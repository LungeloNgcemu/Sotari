import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { Session } from '@supabase/supabase-js'
import Icon from '../../components/Icon'
import DatePicker from '../../components/DatePicker/DatePicker'
import { useConfirm } from '../../components/ConfirmDialog/ConfirmDialog'
import { supabase, isSupabaseConfigured } from '../../lib/supabase'
import {
  adminListEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  listEventMedia,
  uploadEventImage,
  deleteMedia,
  setEventCover,
  slugify,
} from '../../lib/events'
import type { EventItem, EventMedia } from '../../lib/types'
import styles from './Admin.module.css'

export default function Admin() {
  const [session, setSession] = useState<Session | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!supabase) {
      setReady(true)
      return
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setReady(true)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  if (!isSupabaseConfigured) {
    return (
      <Shell>
        <div className={styles.panel}>
          <h1>Admin</h1>
          <p className={styles.muted}>
            Supabase isn't configured yet. Add <code>VITE_SUPABASE_URL</code> and{' '}
            <code>VITE_SUPABASE_ANON_KEY</code> to enable the admin area.
          </p>
        </div>
      </Shell>
    )
  }

  if (!ready) {
    return (
      <Shell>
        <p className={styles.muted}>Loading…</p>
      </Shell>
    )
  }

  return <Shell>{session ? <Dashboard /> : <Login />}</Shell>
}

/* ---------------- Login ---------------- */

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!supabase) return
    setBusy(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError(error.message)
    setBusy(false)
  }

  return (
    <div className={styles.loginWrap}>
      <form className={styles.loginCard} onSubmit={submit}>
        <span className={styles.lock}>
          <Icon name="briefcase" size={26} />
        </span>
        <h1>Admin Login</h1>
        <p className={styles.muted}>Sign in to manage events and photos.</p>
        <label>
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="username"
          />
        </label>
        <label>
          <span>Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </label>
        {error && <p className={styles.error}>{error}</p>}
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign In'}
        </button>
      </form>
    </div>
  )
}

/* ---------------- Dashboard ---------------- */

function Dashboard() {
  const [events, setEvents] = useState<EventItem[]>([])
  const [selected, setSelected] = useState<EventItem | null>(null)
  const { ask, dialog } = useConfirm()

  const refresh = () => adminListEvents().then(setEvents)
  useEffect(() => {
    refresh()
  }, [])

  return (
    <div className={styles.dash}>
      {dialog}
      <header className={styles.dashHead}>
        <h1>Manage Events</h1>
        <button
          className="btn btn-outline"
          onClick={() => supabase?.auth.signOut()}
        >
          Sign out
        </button>
      </header>

      <div className={`${styles.dashGrid} ${selected ? styles.dashGridSplit : ''}`}>
        <div>
          <NewEventForm
            onCreated={(ev) => {
              refresh()
              setSelected(ev)
            }}
          />

          <h2 className={styles.subhead}>All events</h2>
          <ul className={styles.eventList}>
            {events.map((ev) => (
              <li
                key={ev.id}
                className={`${styles.eventRow} ${
                  selected?.id === ev.id ? styles.eventRowActive : ''
                }`}
              >
                <button className={styles.eventPick} onClick={() => setSelected(ev)}>
                  <strong>{ev.title}</strong>
                  <span>
                    {ev.published ? 'Published' : 'Draft'}
                    {ev.event_date ? ` · ${ev.event_date}` : ''}
                  </span>
                </button>
                <button
                  className={styles.del}
                  aria-label="Delete event"
                  onClick={async () => {
                    const ok = await ask({
                      title: 'Delete event?',
                      message: `“${ev.title}” and all of its photos will be permanently removed. This can't be undone.`,
                      confirmLabel: 'Delete event',
                    })
                    if (ok) {
                      await deleteEvent(ev.id)
                      if (selected?.id === ev.id) setSelected(null)
                      refresh()
                    }
                  }}
                >
                  ×
                </button>
              </li>
            ))}
            {events.length === 0 && <p className={styles.muted}>No events yet.</p>}
          </ul>
        </div>

        {selected && (
          <div>
            <EventEditor
              event={selected}
              onSaved={(updated) => {
                setSelected(updated)
                refresh()
              }}
            />
            <MediaManager event={selected} />
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------------- New event ---------------- */

function NewEventForm({ onCreated }: { onCreated: (ev: EventItem) => void }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState('')
  const [published, setPublished] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const ev = await createEvent({
        title: title.trim(),
        slug: slugify(title) + '-' + Math.random().toString(36).slice(2, 6),
        description: description.trim(),
        event_date: date || null,
        published,
      })
      setTitle('')
      setDescription('')
      setDate('')
      onCreated(ev)
    } catch (err) {
      console.error('createEvent failed:', err)
      setError(errMsg(err) || 'Could not create event')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className={styles.card} onSubmit={submit}>
      <h2 className={styles.subhead}>New event</h2>
      <label>
        <span>Title</span>
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />
      </label>
      <label>
        <span>Description / caption</span>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>
      <label>
        <span>Date (optional — past or future)</span>
        <DatePicker value={date} onChange={setDate} placeholder="Pick a date (optional)" />
      </label>
      <label className={styles.checkRow}>
        <input
          type="checkbox"
          checked={published}
          onChange={(e) => setPublished(e.target.checked)}
        />
        <span>Published (visible on the site)</span>
      </label>
      {error && <p className={styles.error}>{error}</p>}
      <button type="submit" className="btn btn-primary" disabled={busy}>
        {busy ? 'Creating…' : 'Create event'}
      </button>
    </form>
  )
}

/* ---------------- Edit event details ---------------- */

function EventEditor({
  event,
  onSaved,
}: {
  event: EventItem
  onSaved: (ev: EventItem) => void
}) {
  const [title, setTitle] = useState(event.title)
  const [description, setDescription] = useState(event.description ?? '')
  const [date, setDate] = useState(event.event_date ?? '')
  const [published, setPublished] = useState(event.published)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  // Reset the form when a different event is selected
  useEffect(() => {
    setTitle(event.title)
    setDescription(event.description ?? '')
    setDate(event.event_date ?? '')
    setPublished(event.published)
    setSaved(false)
    setError('')
  }, [event.id, event.title, event.description, event.event_date, event.published])

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    setSaved(false)
    try {
      const updated = await updateEvent(event.id, {
        title: title.trim(),
        description: description.trim(),
        event_date: date || null,
        published,
      })
      onSaved(updated)
      setSaved(true)
    } catch (err) {
      setError(errMsg(err) || 'Could not save changes')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className={styles.card} onSubmit={submit}>
      <h2 className={styles.subhead}>Edit details</h2>
      <label>
        <span>Title</span>
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />
      </label>
      <label>
        <span>Description / caption</span>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>
      <label>
        <span>Date (optional — past or future)</span>
        <DatePicker value={date} onChange={setDate} placeholder="Pick a date (optional)" />
      </label>
      <label className={styles.checkRow}>
        <input
          type="checkbox"
          checked={published}
          onChange={(e) => setPublished(e.target.checked)}
        />
        <span>Published (visible on the site)</span>
      </label>
      {error && <p className={styles.error}>{error}</p>}
      <div className={styles.saveRow}>
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? 'Saving…' : 'Save changes'}
        </button>
        {saved && (
          <span className={styles.saved}>
            <Icon name="check" size={16} /> Saved
          </span>
        )}
      </div>
    </form>
  )
}

/* ---------------- Media manager ---------------- */

function MediaManager({ event }: { event: EventItem }) {
  const [media, setMedia] = useState<EventMedia[]>([])
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState('')
  const [error, setError] = useState('')
  const [hasCover, setHasCover] = useState<boolean>(Boolean(event.cover_url))
  const fileRef = useRef<HTMLInputElement>(null)
  const { ask, dialog } = useConfirm()

  const refresh = () => listEventMedia(event.id).then(setMedia)
  useEffect(() => {
    setHasCover(Boolean(event.cover_url))
    refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event.id])

  const onFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    setUploading(true)
    setError('')
    let coverSet = hasCover
    try {
      for (let i = 0; i < files.length; i++) {
        setProgress(`Uploading ${i + 1} of ${files.length}…`)
        const row = await uploadEventImage(event.id, files[i], '', media.length + i)
        if (!coverSet) {
          await setEventCover(event.id, row.url)
          coverSet = true
          setHasCover(true)
        }
      }
      await refresh()
    } catch (err) {
      console.error('upload failed:', err)
      setError(errMsg(err) || 'Upload failed')
    } finally {
      setUploading(false)
      setProgress('')
      if (fileRef.current) fileRef.current.value = '' // allow re-picking the same file
    }
  }

  return (
    <div className={styles.card}>
      {dialog}
      <h2 className={styles.subhead}>
        Photos — <span className={styles.muted}>{event.title}</span>
      </h2>

      <button
        type="button"
        className={styles.dropzone}
        onClick={() => fileRef.current?.click()}
        disabled={uploading}
      >
        <Icon name="images" size={28} />
        <span>{uploading ? progress : 'Click to upload images (you can pick several)'}</span>
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => onFiles(e.target.files)}
      />
      {error && <p className={styles.error}>{error}</p>}

      {media.length === 0 ? (
        <p className={styles.muted}>No photos yet for this event.</p>
      ) : (
        <div className={styles.mediaGrid}>
          {media.map((m) => (
            <div key={m.id} className={styles.mediaItem}>
              <img src={m.url} alt={m.caption || ''} />
              <div className={styles.mediaActions}>
                <button
                  title="Make cover"
                  onClick={async () => {
                    await setEventCover(event.id, m.url)
                    setHasCover(true)
                  }}
                >
                  ★
                </button>
                <button
                  title="Delete photo"
                  onClick={async () => {
                    const ok = await ask({
                      title: 'Delete photo?',
                      message: 'This photo will be permanently removed from the event.',
                      confirmLabel: 'Delete photo',
                    })
                    if (ok) {
                      await deleteMedia(m)
                      refresh()
                    }
                  }}
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/* ---------------- helpers ---------------- */

/** Supabase errors are plain objects (not Error instances) — pull out a message. */
function errMsg(err: unknown): string {
  if (!err) return ''
  if (typeof err === 'string') return err
  if (typeof err === 'object' && 'message' in err) {
    return String((err as { message: unknown }).message)
  }
  return ''
}

/* ---------------- Shell ---------------- */

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <section className="section">
      <div className="container">{children}</div>
    </section>
  )
}
