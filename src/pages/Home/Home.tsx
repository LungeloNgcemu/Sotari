import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import HeroSection from '../../components/HeroSection/HeroSection'
import Icon from '../../components/Icon'
import Marquee from '../../components/Marquee/Marquee'
import CountUp from '../../components/CountUp/CountUp'
import { SERVICES, FILMS, STATS, SITE, MISSION } from '../../data/site'
import { HERO, HOME, SERVICE_IMAGES, FILM_IMAGES, FOUNDERS } from '../../data/images'
import styles from './Home.module.css'

export default function Home() {
  return (
    <>
      <HeroSection
        variant="home"
        bgImage={HERO.home}
        eyebrow="Sotari Foundation"
        title={
          <>
            Where Young African Talent <em>Takes the Stage</em>
          </>
        }
        subtitle="We empower youth through skills development, music, performing arts, drama and film production — opening doors to sustainable creative careers across Africa."
      >
        <Link to="/services" className="btn btn-primary">
          Discover Our Work
        </Link>
        <Link to="/contact" className="btn btn-ghost">
          Get Involved
        </Link>
      </HeroSection>

      {/* ---------- Signature marquee ---------- */}
      <Marquee />

      {/* ---------- Intro / about snapshot ---------- */}
      <section className="section">
        <div className={`container ${styles.intro}`}>
          <div className={`reveal-up ${styles.introText}`}>
            <span className="eyebrow">Our Purpose</span>
            <h2 className="section-title">Nurturing creativity, building careers</h2>
            <p className="lead">{MISSION}</p>
            <p className={styles.introBody}>
              Founded in {SITE.founded} by {SITE.founder}, Sotari Foundation began in
              KwaZulu-Natal and has grown into a movement reaching young people across the
              continent. From the rehearsal room to the screen, we help talent become
              craft — and craft become opportunity.
            </p>
            <Link to="/about" className="btn btn-outline">
              About the Foundation
            </Link>
          </div>

          <div
            className={`reveal-up image-frame image-frame-accent-purple ${styles.introImage}`}
          >
            <img
              src={HOME.aboutSnapshot}
              alt="Young performers at a Sotari Foundation event"
              loading="lazy"
            />
          </div>
        </div>

        {/* Stats strip */}
        <div className={`container ${styles.statStrip}`}>
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`reveal-up ${styles.statCard}`}
              style={{ '--reveal-delay': `${i * 0.1}s` } as CSSProperties}
            >
              <span className={styles.statValue}>
                <CountUp value={s.value} />
              </span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Meet the founder ---------- */}
      <section className={`section ${styles.founderBand}`}>
        <div className={`container ${styles.founder}`}>
          <div className={`reveal-up ${styles.founderMedia}`}>
            <div className={styles.founderMain}>
              <img
                src={FOUNDERS.mbali}
                alt={`${SITE.founder}, Founder of Sotari Foundation`}
                loading="lazy"
              />
            </div>
            <div className={styles.founderAccent}>
              <img src={FOUNDERS.mbaliFull} alt={SITE.founder} loading="lazy" />
            </div>
            <div className={styles.founderTag}>
              <span className={styles.founderTagYear}>Since {SITE.founded}</span>
              <span className={styles.founderTagText}>Founder &amp; Visionary</span>
            </div>
          </div>

          <div
            className={`reveal-up ${styles.founderText}`}
            style={{ '--reveal-delay': '0.12s' } as CSSProperties}
          >
            <span className="eyebrow">Meet the Founder</span>
            <h2 className="section-title">{SITE.founder}</h2>
            <p className={styles.founderRole}>Founder, Sotari Foundation</p>
            <p className={styles.founderQuote}>
              “When you invest in a young artist, you invest in a whole community's
              future.”
            </p>
            <p className={styles.founderBody}>
              In {SITE.founded}, {SITE.founder} founded Sotari Foundation with a conviction
              that every young person carries a talent worth nurturing. From her home in
              KwaZulu-Natal, she has grown the Foundation into a movement reaching young
              creatives across Africa — building a database of over 70 talents and
              partnering with municipalities to turn passion into sustainable careers.
            </p>
            <p className={styles.founderBody}>
              Her vision drives everything we do: empowering young people to embrace their
              talents, celebrate their heritage, and step confidently onto the stage and
              the screen.
            </p>
            <Link to="/about" className="btn btn-outline">
              Read Our Full Story
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Services preview ---------- */}
      <section className={`section ${styles.servicesBand}`}>
        <div className="container">
          <div className={`reveal-up ${styles.bandHead}`}>
            <div>
              <span className="eyebrow">What We Do</span>
              <h2 className="section-title">Four pathways to empowerment</h2>
            </div>
            <Link to="/services" className={styles.headLink}>
              All services <Icon name="arrow" size={18} />
            </Link>
          </div>

          <div className={styles.serviceGrid}>
            {SERVICES.map((service, i) => (
              <Link
                to="/services"
                key={service.title}
                className={`reveal-up ${styles.serviceCard}`}
                style={{ '--reveal-delay': `${i * 0.09}s` } as CSSProperties}
              >
                <div className={styles.serviceMedia}>
                  <img
                    src={SERVICE_IMAGES[service.title]}
                    alt={service.title}
                    loading="lazy"
                  />
                  <span className={styles.serviceNum}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.serviceIcon}>
                    <Icon name={service.icon} size={26} />
                  </span>
                </div>
                <div className={styles.serviceBody}>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceBlurb}>{service.blurb}</p>
                  <span className={styles.serviceMore}>
                    Learn more <Icon name="arrow" size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Films preview ---------- */}
      <section className="section">
        <div className="container">
          <div className={`reveal-up ${styles.bandHead}`}>
            <div>
              <span className="eyebrow">Films &amp; Productions</span>
              <h2 className="section-title">Stories worth telling</h2>
            </div>
            <Link to="/films" className={styles.headLink}>
              View productions <Icon name="arrow" size={18} />
            </Link>
          </div>

          <div className={styles.filmGrid}>
            {FILMS.map((film, i) => (
              <Link
                to="/films"
                key={film.title}
                className={`reveal-up ${styles.filmCard}`}
                style={{ '--reveal-delay': `${i * 0.12}s` } as CSSProperties}
              >
                <div className={styles.filmMedia}>
                  <img src={FILM_IMAGES[film.title]} alt={film.title} loading="lazy" />
                  <span className={styles.filmBadge}>
                    <Icon name="award" size={15} />
                    {film.status}
                  </span>
                </div>
                <div className={styles.filmBody}>
                  <h3 className={styles.filmTitle}>{film.title}</h3>
                  <p className={styles.filmLogline}>{film.logline}</p>
                  <span className={styles.filmLink}>
                    <Icon name="play" size={16} /> Learn more
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Gallery preview ---------- */}
      <section className={`section ${styles.galleryBand}`}>
        <div className="container">
          <div className={`reveal-up ${styles.bandHead}`}>
            <div>
              <span className="eyebrow">In Pictures</span>
              <h2 className="section-title">Moments from our journey</h2>
            </div>
            <Link to="/gallery" className={styles.headLink}>
              Full gallery <Icon name="arrow" size={18} />
            </Link>
          </div>

          <div className={styles.galleryGrid}>
            {HOME.galleryPreview.map((src, i) => {
              const isLast = i === HOME.galleryPreview.length - 1
              return (
                <Link
                  to="/gallery"
                  key={src}
                  className={`reveal-up image-frame ${styles.galleryTile} ${
                    i === 0 ? styles.galleryTileLarge : ''
                  }`}
                  style={{ '--reveal-delay': `${i * 0.06}s` } as CSSProperties}
                >
                  <img src={src} alt="Sotari Foundation moment" loading="lazy" />
                  {isLast ? (
                    <span className={`${styles.galleryOverlay} ${styles.galleryViewAll}`}>
                      <Icon name="images" size={26} />
                      <span className={styles.galleryViewAllText}>View Gallery</span>
                    </span>
                  ) : (
                    <span className={styles.galleryOverlay}>
                      <span className={styles.galleryIcon}>
                        <Icon name="expand" size={20} />
                      </span>
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ---------- CTA band ---------- */}
      <section
        className={styles.cta}
        style={{ backgroundImage: `url(${HOME.ctaBackground})` }}
      >
        <div className={styles.ctaOverlay} aria-hidden />
        <div className={`reveal-up container ${styles.ctaInner}`}>
          <h2 className={styles.ctaTitle}>
            Help us empower the next generation of African storytellers
          </h2>
          <p className={styles.ctaText}>
            Partner with us, mentor a young talent, or support a production. Every
            contribution opens a door.
          </p>
          <div className={styles.ctaActions}>
            <Link to="/contact" className="btn btn-primary">
              Partner With Us
            </Link>
            <Link to="/gallery" className="btn btn-ghost">
              See Our Impact
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
