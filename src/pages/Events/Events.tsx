import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import HeroSection from '../../components/HeroSection/HeroSection'
import Icon from '../../components/Icon'
import { isSupabaseConfigured } from '../../lib/supabase'
import { listEvents, formatEventDate } from '../../lib/events'
import { HERO } from '../../data/images'
import type { EventItem } from '../../lib/types'
import styles from './Events.module.css'

export default function Events() {
  const [events, setEvents] = useState<EventItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true
    listEvents()
      .then((data) => active && setEvents(data))
      .catch(() => active && setError(true))
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [])

  const today = new Date().toISOString().slice(0, 10)

  return (
    <>
      <HeroSection
        eyebrow="Events"
        title="Our Events & Highlights"
        subtitle="Workshops, performances and community gatherings — explore each event and its photo highlights."
        bgImage={HERO.gallery}
      />

      <section className="section">
        <div className="container">
          {!isSupabaseConfigured ? (
            <Notice
              title="Events are being set up"
              text="This section will list our events and photo highlights soon. Please check back shortly."
            />
          ) : loading ? (
            <div className={styles.grid}>
              {[0, 1, 2].map((i) => (
                <div key={i} className={`${styles.card} ${styles.skeleton}`} />
              ))}
            </div>
          ) : error ? (
            <Notice
              title="Couldn't load events"
              text="Something went wrong fetching events. Please refresh the page to try again."
            />
          ) : events.length === 0 ? (
            <Notice
              title="No events yet"
              text="We haven't published any events yet — check back soon for highlights from our work."
            />
          ) : (
            <div className={styles.grid}>
              {events.map((ev) => {
                const upcoming = ev.event_date ? ev.event_date >= today : false
                return (
                  <Link key={ev.id} to={`/events/${ev.slug}`} className={styles.card}>
                    <div className={styles.media}>
                      {ev.cover_url ? (
                        <img src={ev.cover_url} alt={ev.title} loading="lazy" />
                      ) : (
                        <span className={styles.placeholder}>
                          <Icon name="images" size={40} />
                        </span>
                      )}
                      {ev.event_date && (
                        <span
                          className={`${styles.badge} ${
                            upcoming ? styles.badgeUpcoming : ''
                          }`}
                        >
                          {upcoming ? 'Upcoming' : 'Past'}
                        </span>
                      )}
                    </div>
                    <div className={styles.body}>
                      {ev.event_date && (
                        <span className={styles.date}>
                          <Icon name="award" size={15} />
                          {formatEventDate(ev.event_date)}
                        </span>
                      )}
                      <h3 className={styles.title}>{ev.title}</h3>
                      {ev.description && (
                        <p className={styles.excerpt}>{ev.description}</p>
                      )}
                      <span className={styles.more}>
                        View event <Icon name="arrow" size={16} />
                      </span>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

function Notice({ title, text }: { title: string; text: string }) {
  return (
    <div className={styles.notice}>
      <span className={styles.noticeIcon}>
        <Icon name="images" size={30} />
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}
