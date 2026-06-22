import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import HeroSection from '../../components/HeroSection/HeroSection'
import Icon from '../../components/Icon'
import CountUp from '../../components/CountUp/CountUp'
import { SITE, VISION, MISSION, COUNTRIES, STATS, LEADERSHIP } from '../../data/site'
import { HERO, ABOUT, REGION_IMAGES, FOUNDERS } from '../../data/images'
import styles from './About.module.css'

/** Map known founder photos by name; everyone else gets a monogram. */
const FOUNDER_PHOTO: Record<string, string> = {
  'Mbali Kubheka': FOUNDERS.mbali,
}

export default function About() {
  return (
    <>
      <HeroSection
        eyebrow="About Us"
        title="Our Story"
        subtitle="A movement born in KwaZulu-Natal, reaching young creatives across Africa."
        bgImage={HERO.about}
      />

      {/* ---------- Story ---------- */}
      <section className="section">
        <div className={`container ${styles.story}`}>
          <div className={`reveal-up ${styles.storyText}`}>
            <span className="eyebrow">Who We Are</span>
            <h2 className="section-title">Empowering youth through the arts</h2>
            <p className={styles.body}>
              Sotari Foundation was founded in {SITE.founded} by {SITE.founder} with a
              single conviction: that every young person carries a talent worth nurturing.
              We empower youth through skills development, music, performing arts and
              drama — meeting them where they are and walking with them toward sustainable
              creative careers.
            </p>
            <p className={styles.body}>
              We operate in KwaZulu-Natal and have expanded across Africa, including
              Swaziland, Zimbabwe, Mozambique and Lesotho. Today we hold a database of
              over <strong>70 young talents</strong> and partner with local municipalities
              such as Phongola to bring opportunity directly to communities.
            </p>
            <blockquote className={styles.quote}>
              “When you invest in a young artist, you invest in a whole community's
              future.”
              <cite>— {SITE.founder}, Founder</cite>
            </blockquote>
          </div>

          <div
            className={`reveal-up ${styles.storyMedia}`}
            style={{ '--reveal-delay': '0.12s' } as CSSProperties}
          >
            <div className={`image-frame image-frame-accent ${styles.storyImage}`}>
              <img
                src={ABOUT.story}
                alt="Sotari Foundation youth in performance"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Founders ---------- */}
      <section className={`section ${styles.foundersBand}`}>
        <div className="container">
          <div className={styles.foundersHead}>
            <span className="eyebrow">Our Leadership</span>
            <h2 className="section-title">Meet the founder</h2>
            <p className="lead">
              The vision and drive behind Sotari Foundation's mission to empower young
              African creatives.
            </p>
          </div>

          <div className={styles.foundersGrid}>
            {LEADERSHIP.map((leader, i) => {
              const photo = FOUNDER_PHOTO[leader.name]
              return (
                <article
                  key={leader.name}
                  className={`reveal-up ${styles.founderCard}`}
                  style={{ '--reveal-delay': `${i * 0.1}s` } as CSSProperties}
                >
                  <div
                    className={`image-portrait ${i % 2 === 1 ? 'image-portrait-red' : ''} ${
                      styles.portrait
                    }`}
                  >
                    {photo ? (
                      <img src={photo} alt={leader.name} loading="lazy" />
                    ) : (
                      <span className={styles.monogram}>{leader.initials}</span>
                    )}
                  </div>
                  <h3 className={styles.founderName}>{leader.name}</h3>
                  <p className={styles.founderTitle}>{leader.title}</p>
                  <p className={styles.founderBio}>{leader.bio}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* ---------- Stats (impact) ---------- */}
      <section
        className={styles.statBand}
        style={{ backgroundImage: `url(${ABOUT.impact})` }}
      >
        <div className={styles.statOverlay} aria-hidden />
        <div className={`container ${styles.statRow}`}>
          {STATS.map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statValue}>
                <CountUp value={s.value} />
              </span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Vision & Mission ---------- */}
      <section className="section">
        <div className={`container ${styles.vmGrid}`}>
          <article className={`reveal-up ${styles.vmCard}`}>
            <div className={styles.vmIcon}>
              <Icon name="compass" size={28} />
            </div>
            <h3 className={styles.vmTitle}>Our Vision</h3>
            <p className={styles.vmText}>{VISION}</p>
          </article>
          <article
            className={`reveal-up ${styles.vmCard} ${styles.vmCardAlt}`}
            style={{ '--reveal-delay': '0.12s' } as CSSProperties}
          >
            <div className={styles.vmIcon}>
              <Icon name="target" size={28} />
            </div>
            <h3 className={styles.vmTitle}>Our Mission</h3>
            <p className={styles.vmText}>{MISSION}</p>
          </article>
        </div>
      </section>

      {/* ---------- Reach ---------- */}
      <section className={`section ${styles.reachBand}`}>
        <div className="container">
          <div className={styles.reachHead}>
            <span className="eyebrow">Where We Operate</span>
            <h2 className="section-title">Rooted locally, growing across Africa</h2>
            <p className="lead">
              From our home in KwaZulu-Natal, our programs now touch communities across
              the region.
            </p>
          </div>
          <div className={styles.countryGrid}>
            {COUNTRIES.map((c, i) => (
              <div
                key={c}
                className={`reveal-up image-frame ${styles.country}`}
                style={{ '--reveal-delay': `${i * 0.07}s` } as CSSProperties}
              >
                <img src={REGION_IMAGES[c]} alt={c} loading="lazy" />
                <span className={styles.countryOverlay} />
                <span className={styles.countryName}>
                  <Icon name="pin" size={16} /> {c}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className={styles.cta}>
        <div className={`container ${styles.ctaInner}`}>
          <h2 className={styles.ctaTitle}>Be part of our story</h2>
          <p className={styles.ctaText}>
            Whether you mentor, partner or support, there's a place for you in the Sotari
            family.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Get In Touch
          </Link>
        </div>
      </section>
    </>
  )
}
