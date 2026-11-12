import { supabase } from './supabase'
import { compressImage } from './compressImage'
import type { EventItem, EventMedia, Comment } from './types'

const BUCKET = 'event-images'

/** Extract the in-bucket object path (e.g. "<eventId>/<file>.jpg") from a public URL. */
function storagePathFromUrl(url: string): string | null {
  const marker = `/${BUCKET}/`
  const i = url.indexOf(marker)
  if (i === -1) return null // external URL we don't own — leave it alone
  return url.slice(i + marker.length).split('?')[0]
}

/* ============================================================
   Public reads
   ============================================================ */

/** Published events, newest event_date first (undated events fall to the end). */
export async function listEvents(): Promise<EventItem[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('published', true)
    .order('event_date', { ascending: false, nullsFirst: false })
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data ?? []) as EventItem[]
}

export async function getEventBySlug(
  slug: string,
): Promise<{ event: EventItem; media: EventMedia[] } | null> {
  if (!supabase) return null
  const { data: event, error } = await supabase
    .from('events')
    .select('*')
    .eq('slug', slug)
    .maybeSingle()
  if (error || !event) return null

  const { data: media } = await supabase
    .from('event_media')
    .select('*')
    .eq('event_id', event.id)
    .order('position', { ascending: true })
    .order('created_at', { ascending: true })

  return { event: event as EventItem, media: (media ?? []) as EventMedia[] }
}

/* ============================================================
   Comments (public read + insert)
   ============================================================ */

export async function listComments(eventId: string): Promise<Comment[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('comments')
    .select('*')
    .eq('event_id', eventId)
    .order('created_at', { ascending: true }) // oldest first → chat order
  if (error) throw error
  return (data ?? []) as Comment[]
}

export async function addComment(
  eventId: string,
  authorName: string,
  body: string,
): Promise<Comment> {
  if (!supabase) throw new Error('Supabase not configured')
  const { data, error } = await supabase
    .from('comments')
    .insert({ event_id: eventId, author_name: authorName, body })
    .select()
    .single()
  if (error) throw error
  return data as Comment
}

/* ============================================================
   Admin (require an authenticated session)
   ============================================================ */

/** All events incl. unpublished — for the admin dashboard. */
export async function adminListEvents(): Promise<EventItem[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data ?? []) as EventItem[]
}

export interface NewEventInput {
  title: string
  slug: string
  description: string
  event_date: string | null
  published: boolean
}

export async function createEvent(input: NewEventInput): Promise<EventItem> {
  if (!supabase) throw new Error('Supabase not configured')
  const { data, error } = await supabase
    .from('events')
    .insert(input)
    .select()
    .single()
  if (error) throw error
  return data as EventItem
}

export interface EventUpdate {
  title: string
  description: string
  event_date: string | null
  published: boolean
}

export async function updateEvent(
  id: string,
  fields: EventUpdate,
): Promise<EventItem> {
  if (!supabase) throw new Error('Supabase not configured')
  const { data, error } = await supabase
    .from('events')
    .update(fields)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data as EventItem
}

export async function deleteEvent(id: string): Promise<void> {
  if (!supabase) throw new Error('Supabase not configured')

  // Remove every image file for this event from the bucket first.
  // (The DB rows in event_media are removed automatically by the FK cascade.)
  const media = await listEventMedia(id)
  const paths = media
    .map((m) => storagePathFromUrl(m.url))
    .filter((p): p is string => Boolean(p))
  if (paths.length) {
    const { error: rmErr } = await supabase.storage.from(BUCKET).remove(paths)
    if (rmErr) console.warn('Storage remove failed:', rmErr.message)
  }

  const { error } = await supabase.from('events').delete().eq('id', id)
  if (error) throw error
}

/** Upload one image to Storage, then record it in event_media. Returns the row. */
export async function uploadEventImage(
  eventId: string,
  file: File,
  caption = '',
  position = 0,
): Promise<EventMedia> {
  if (!supabase) throw new Error('Supabase not configured')

  // Shrink + re-encode in the browser before uploading, to keep storage small.
  const toUpload = await compressImage(file)
  if (toUpload !== file) {
    const kb = (n: number) => `${Math.round(n / 1024)}KB`
    console.info(
      `[compress] ${file.name}: ${kb(file.size)} → ${kb(toUpload.size)} ` +
        `(${Math.round((1 - toUpload.size / file.size) * 100)}% smaller)`,
    )
  }

  const ext = (toUpload.name.split('.').pop() || 'jpg').toLowerCase()
  const safe = toUpload.name
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-z0-9-_]/gi, '-')
    .slice(0, 40)
  const path = `${eventId}/${Date.now()}-${safe}.${ext}`

  const { error: upErr } = await supabase.storage
    .from(BUCKET)
    .upload(path, toUpload, {
      cacheControl: '3600',
      upsert: false,
      contentType: toUpload.type,
    })
  if (upErr) throw upErr

  const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(path)

  const { data, error } = await supabase
    .from('event_media')
    .insert({ event_id: eventId, url: pub.publicUrl, caption, position })
    .select()
    .single()
  if (error) throw error
  return data as EventMedia
}

export async function listEventMedia(eventId: string): Promise<EventMedia[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('event_media')
    .select('*')
    .eq('event_id', eventId)
    .order('position', { ascending: true })
    .order('created_at', { ascending: true })
  if (error) throw error
  return (data ?? []) as EventMedia[]
}

export async function deleteMedia(media: EventMedia): Promise<void> {
  if (!supabase) throw new Error('Supabase not configured')
  // Remove the file from the bucket so we don't leave orphaned storage.
  const path = storagePathFromUrl(media.url)
  if (path) {
    const { error: rmErr } = await supabase.storage.from(BUCKET).remove([path])
    if (rmErr) console.warn('Storage remove failed:', rmErr.message)
  }
  const { error } = await supabase.from('event_media').delete().eq('id', media.id)
  if (error) throw error
}

export async function setEventCover(eventId: string, url: string): Promise<void> {
  if (!supabase) throw new Error('Supabase not configured')
  const { error } = await supabase
    .from('events')
    .update({ cover_url: url })
    .eq('id', eventId)
  if (error) throw error
}

export async function deleteComment(id: string): Promise<void> {
  if (!supabase) throw new Error('Supabase not configured')
  const { error } = await supabase.from('comments').delete().eq('id', id)
  if (error) throw error
}

/* ---------- helpers ---------- */

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
}

export function formatEventDate(date: string | null): string {
  if (!date) return ''
  // date is "YYYY-MM-DD"; format without timezone surprises
  const [y, m, d] = date.split('-').map(Number)
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ]
  return `${d} ${months[m - 1]} ${y}`
}
