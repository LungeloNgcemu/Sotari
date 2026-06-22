import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import HeroSection from '../../components/HeroSection/HeroSection'
import Icon from '../../components/Icon'
import { FILMS } from '../../data/site'
import { HERO, FILM_IMAGES, BEHIND_SCENES } from '../../data/images'
import styles from './Films.module.css'

export default function Films() {
  return (
    <>
      <HeroSection
        eyebrow="Films & Productions"
        title="Stories From Our Streets"
        subtitle="Award-winning productions that put African talent, heritage and untold stories on screen."
        bgImage={HERO.films}
      />

      {/* ---------- Featured films ---------- */}
      <section className="section">
        <div className="container">
          <div className={styles.intro}>
            <span className="eyebrow">Featured Productions</span>
            <h2 className="section-title">Our films</h2>
            <p className="lead">
              Created and produced for television, our films showcase local talent and the
              richness of African storytelling.
            </p>
          </div>

          <div className={styles.filmList}>
            {FILMS.map((film, i) => (
              <article
                key={film.title}
                className={`reveal-up ${styles.film} ${i % 2 === 1 ? styles.reverse : ''}`}
              >
                <div className={`image-frame ${styles.poster}`}>
                  <img src={FILM_IMAGES[film.title]} alt={`${film.title} — film still`} loading="lazy" />
                  <span className={styles.posterGlow} aria-hidden />
                  <span className={styles.posterPlay}>
                    <Icon name="play" size={26} />
                  </span>
                </div>
                <div className={styles.filmInfo}>
                  <span className={styles.badge}>
                    <Icon name="award" size={16} /> {film.status}
                  </span>
                  <h3 className={styles.filmTitle}>{film.title}</h3>
                  <p className={styles.filmText}>{film.logline}</p>
                  <div className={styles.filmMeta}>
                    <span>
                      <Icon name="users" size={18} /> Emerging local cast
                    </span>
                    <span>
                      <Icon name="globe" size={18} /> African storytelling
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Why our films matter ---------- */}
      <section className={`section ${styles.whyBand}`}>
        <div className="container">
          <div className={styles.whyHead}>
            <span className="eyebrow">More Than Entertainment</span>
            <h2 className="section-title">Why our productions matter</h2>
          </div>
          <div className={styles.whyGrid}>
            <div className={`reveal-up ${styles.whyCard}`}>
              <div className={styles.whyIcon}>
                <Icon name="spark" size={26} />
              </div>
              <h3>Showcasing talent</h3>
              <p>
                Every production is a stage for the young performers, crew and creatives
                trained through our programs.
              </p>
            </div>
            <div
              className={`reveal-up ${styles.whyCard}`}
              style={{ '--reveal-delay': '0.1s' } as CSSProperties}
            >
              <div className={styles.whyIcon}>
                <Icon name="heart" size={26} />
              </div>
              <h3>Celebrating heritage</h3>
              <p>
                Our stories are rooted in local culture — honouring the heritage and voices
                of African communities.
              </p>
            </div>
            <div
              className={`reveal-up ${styles.whyCard}`}
              style={{ '--reveal-delay': '0.2s' } as CSSProperties}
            >
              <div className={styles.whyIcon}>
                <Icon name="briefcase" size={26} />
              </div>
              <h3>Creating careers</h3>
              <p>
                Each film is real-world experience and paid opportunity, building a bridge
                into the film and TV industries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Behind the scenes ---------- */}
      <section className="section">
        <div className="container">
          <div className={styles.btsHead}>
            <span className="eyebrow">Behind the Scenes</span>
            <h2 className="section-title">On set with our young creatives</h2>
            <p className="lead">
              From rehearsal to the final take — a look at the talent and teamwork that
              brings every Sotari production to life.
            </p>
          </div>
          <div className={styles.btsGrid}>
            {BEHIND_SCENES.map((src, i) => (
              <div
                key={src}
                className={`reveal-up image-frame ${styles.btsTile}`}
                style={{ '--reveal-delay': `${i * 0.1}s` } as CSSProperties}
              >
                <img src={src} alt={`Behind the scenes ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className={styles.cta}>
        <div className={`container ${styles.ctaInner}`}>
          <h2 className={styles.ctaTitle}>Want to collaborate on a production?</h2>
          <p className={styles.ctaText}>
            We're always looking for broadcasters, partners and supporters to help bring
            the next story to screen.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Work With Us
          </Link>
        </div>
      </section>
    </>
  )
}
