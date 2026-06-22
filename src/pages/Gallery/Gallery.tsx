import { useEffect, useMemo, useState, useCallback } from 'react'
import HeroSection from '../../components/HeroSection/HeroSection'
import { GALLERY, GALLERY_CATEGORIES } from '../../data/gallery'
import styles from './Gallery.module.css'

export default function Gallery() {
  const [active, setActive] = useState<string>('All')
  const [lightbox, setLightbox] = useState<number | null>(null)

  const photos = useMemo(
    () => (active === 'All' ? GALLERY : GALLERY.filter((p) => p.category === active)),
    [active],
  )

  const close = useCallback(() => setLightbox(null), [])
  const next = useCallback(
    () => setLightbox((i) => (i === null ? i : (i + 1) % photos.length)),
    [photos.length],
  )
  const prev = useCallback(
    () => setLightbox((i) => (i === null ? i : (i - 1 + photos.length) % photos.length)),
    [photos.length],
  )

  // Keyboard navigation for the lightbox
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

  return (
    <>
      <HeroSection
        eyebrow="Gallery"
        title="Moments That Move Us"
        subtitle="Performances, workshops and community — a glimpse of the young talent at the heart of Sotari Foundation."
        bgImage="/gallery/event-one/DSC_4568.jpg"
      />

      <section className="section">
        <div className="container">
          <div className={styles.filters}>
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`${styles.filter} ${active === cat ? styles.filterActive : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className={styles.grid}>
            {photos.map((photo, i) => (
              <button
                key={photo.src}
                className={styles.tile}
                onClick={() => setLightbox(i)}
                aria-label="Open photo"
              >
                <img src={photo.src} alt="Sotari Foundation event" loading="lazy" />
                <span className={styles.tileOverlay} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightbox !== null && (
        <div className={styles.lightbox} onClick={close} role="dialog" aria-modal="true">
          <button className={styles.lbClose} onClick={close} aria-label="Close">
            ×
          </button>
          <button
            className={`${styles.lbNav} ${styles.lbPrev}`}
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
            aria-label="Previous photo"
          >
            ‹
          </button>
          <img
            src={photos[lightbox].src}
            alt="Sotari Foundation event"
            className={styles.lbImage}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className={`${styles.lbNav} ${styles.lbNext}`}
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            aria-label="Next photo"
          >
            ›
          </button>
          <span className={styles.lbCount}>
            {lightbox + 1} / {photos.length}
          </span>
        </div>
      )}
    </>
  )
}
