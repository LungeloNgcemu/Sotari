import { useCallback, useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../../components/Icon'
import {
  getEventBySlug,
  listComments,
  addComment,
  formatEventDate,
} from '../../lib/events'
import type { EventItem, EventMedia, Comment } from '../../lib/types'
import styles from './EventDetail.module.css'

export default function EventDetail() {
  const { slug = '' } = useParams()
  const [event, setEvent] = useState<EventItem | null>(null)
  const [media, setMedia] = useState<EventMedia[]>([])
  const [loading, setLoading] = useState(true)
  const [lightbox, setLightbox] = useState<number | null>(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    getEventBySlug(slug)
      .then((res) => {
        if (!active) return
        if (res) {
          setEvent(res.event)
          setMedia(res.media)
        }
      })
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [slug])

  const close = useCallback(() => setLightbox(null), [])
  const next = useCallback(
    () => setLightbox((i) => (i === null ? i : (i + 1) % media.length)),
    [media.length],
  )
  const prev = useCallback(
    () => setLightbox((i) => (i === null ? i : (i - 1 + media.length) % media.length)),
    [media.length],
  )

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [lightbox, close, next, prev])

  if (loading) {
    return (
      <div className={`container ${styles.statePad}`}>
        <p className={styles.loading}>Loading event…</p>
      </div>
    )
  }

  if (!event) {
    return (
      <div className={`container ${styles.statePad}`}>
        <div className={styles.notFound}>
          <h1>Event not found</h1>
          <p>This event may have been moved or unpublished.</p>
          <Link to="/events" className="btn btn-primary">
            Back to Events
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Header */}
      <section
        className={styles.header}
        style={
          event.cover_url ? { backgroundImage: `url(${event.cover_url})` } : undefined
        }
      >
        <div className={styles.headerOverlay} aria-hidden />
        <div className={`container ${styles.headerInner}`}>
          <Link to="/events" className={styles.back}>
            <Icon name="arrow" size={16} className={styles.backIcon} /> All events
          </Link>
          {event.event_date && (
            <span className={styles.date}>
              <Icon name="award" size={16} /> {formatEventDate(event.event_date)}
            </span>
          )}
          <h1 className={styles.title}>{event.title}</h1>
          {event.description && <p className={styles.lead}>{event.description}</p>}
        </div>
      </section>

      {/* Gallery + chat side-by-side */}
      <section className={styles.content}>
        <div className={`container ${styles.contentGrid}`}>
          <div className={styles.galleryCol}>
            {media.length === 0 ? (
              <p className={styles.noPhotos}>Photos for this event are coming soon.</p>
            ) : (
              <div className={styles.gallery}>
                {media.map((m, i) => (
                  <button
                    key={m.id}
                    className={styles.tile}
                    onClick={() => setLightbox(i)}
                    aria-label={m.caption || 'Open photo'}
                  >
                    <img src={m.url} alt={m.caption || event.title} loading="lazy" />
                    <span className={styles.tileOverlay} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <CommentsSection eventId={event.id} />
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && media[lightbox] && (
        <div className={styles.lightbox} onClick={close} role="dialog" aria-modal="true">
          <button className={styles.lbClose} onClick={close} aria-label="Close">
            ×
          </button>
          {media.length > 1 && (
            <button
              className={`${styles.lbNav} ${styles.lbPrev}`}
              onClick={(e) => {
                e.stopPropagation()
                prev()
              }}
              aria-label="Previous"
            >
              ‹
            </button>
          )}
          <figure className={styles.lbFigure} onClick={(e) => e.stopPropagation()}>
            <img src={media[lightbox].url} alt={media[lightbox].caption || event.title} />
            {media[lightbox].caption && <figcaption>{media[lightbox].caption}</figcaption>}
          </figure>
          {media.length > 1 && (
            <button
              className={`${styles.lbNav} ${styles.lbNext}`}
              onClick={(e) => {
                e.stopPropagation()
                next()
              }}
              aria-label="Next"
            >
              ›
            </button>
          )}
          <span className={styles.lbCount}>
            {lightbox + 1} / {media.length}
          </span>
        </div>
      )}
    </>
  )
}

/* ---------------- Comments ---------------- */

function CommentsSection({ eventId }: { eventId: string }) {
  const [comments, setComments] = useState<Comment[]>([])
  const [name, setName] = useState('')
  const [body, setBody] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')
  const scrollRef = useRef<HTMLDivElement>(null)

  const toBottom = () => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }

  useEffect(() => {
    let active = true
    listComments(eventId)
      .then((c) => {
        if (!active) return
        setComments(c)
        requestAnimationFrame(toBottom)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [eventId])

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!name.trim() || !body.trim()) return
    setStatus('sending')
    try {
      const created = await addComment(eventId, name.trim(), body.trim())
      setComments((prev) => [...prev, created])
      setBody('')
      setStatus('idle')
      requestAnimationFrame(toBottom)
    } catch {
      setStatus('error')
    }
  }

  return (
    <aside className={styles.chat}>
      <div className={styles.chatHeader}>
        <Icon name="users" size={18} />
        <span className={styles.chatTitle}>Comments</span>
        {comments.length > 0 && (
          <span className={styles.chatCount}>{comments.length}</span>
        )}
      </div>

      <div className={styles.chatBody} ref={scrollRef}>
        {comments.length === 0 ? (
          <p className={styles.chatEmpty}>No comments yet — start the conversation.</p>
        ) : (
          comments.map((c) => (
            <div key={c.id} className={styles.bubbleRow}>
              <span
                className={styles.avatar}
                style={{ background: colorFor(c.author_name) }}
              >
                {c.author_name.charAt(0).toUpperCase()}
              </span>
              <div className={styles.bubble}>
                <div className={styles.bubbleHead}>
                  <strong>{c.author_name}</strong>
                  <time>{formatTime(c.created_at)}</time>
                </div>
                <p className={styles.bubbleText}>{c.body}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <form className={styles.composer} onSubmit={submit}>
        <input
          className={styles.composerName}
          type="text"
          placeholder="Your name"
          value={name}
          maxLength={80}
          required
          onChange={(e) => setName(e.target.value)}
        />
        <div className={styles.composerRow}>
          <textarea
            className={styles.composerInput}
            placeholder="Write a comment…"
            value={body}
            maxLength={2000}
            rows={1}
            required
            onChange={(e) => setBody(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                e.currentTarget.form?.requestSubmit()
              }
            }}
          />
          <button
            type="submit"
            className={styles.sendBtn}
            disabled={status === 'sending'}
            aria-label="Send comment"
          >
            <Icon name="arrow" size={18} />
          </button>
        </div>
        {status === 'error' && (
          <p className={styles.composerError}>Couldn't send — please try again.</p>
        )}
      </form>
    </aside>
  )
}

/* ---------- chat helpers ---------- */

const AVATAR_COLORS = ['#3D2270', '#C0152A', '#5a3a9a', '#9c1022', '#2a1750', '#7a2f8a']

function colorFor(name: string): string {
  let h = 0
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h)
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length]
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleString([], {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
