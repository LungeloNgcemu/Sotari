import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import HeroSection from '../../components/HeroSection/HeroSection'
import Icon from '../../components/Icon'
import CountUp from '../../components/CountUp/CountUp'
import { SERVICES } from '../../data/site'
import { HERO, SERVICE_IMAGES } from '../../data/images'
import styles from './Services.module.css'

const PROCESS = [
  {
    step: '01',
    title: 'Discover',
    text: 'We identify young talent in communities and welcome them into our growing database of creatives.',
  },
  {
    step: '02',
    title: 'Develop',
    text: 'Through hands-on workshops and mentorship, raw ability is shaped into industry-ready skill.',
  },
  {
    step: '03',
    title: 'Produce',
    text: 'Talent is put to work on real films and productions that showcase local stories and heritage.',
  },
  {
    step: '04',
    title: 'Sustain',
    text: 'We connect graduates with broadcasters and partners, turning passion into lasting careers.',
  },
]

export default function Services() {
  return (
    <>
      <HeroSection
        eyebrow="Our Services"
        title="What We Offer"
        subtitle="From first workshop to first screen credit — a complete pathway for young creatives."
        bgImage={HERO.services}
      />

      {/* ---------- Service sections (alternating image / text) ---------- */}
      <section className="section">
        <div className="container">
          <div className={styles.serviceList}>
            {SERVICES.map((service, i) => {
              const reversed = i % 2 === 1
              return (
                <article
                  key={service.title}
                  className={`reveal-up ${styles.serviceRow} ${
                    reversed ? styles.reverse : ''
                  }`}
                >
                  <div
                    className={`image-frame ${
                      reversed ? 'image-frame-accent' : 'image-frame-accent-purple'
                    } ${styles.serviceImage}`}
                  >
                    <img src={SERVICE_IMAGES[service.title]} alt={service.title} loading="lazy" />
                  </div>
                  <div className={styles.serviceContent}>
                    <div className={styles.serviceIcon}>
                      <Icon name={service.icon} size={28} />
                    </div>
                    <span className={styles.serviceNum}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className={styles.serviceTitle}>{service.title}</h3>
                    <p className={styles.serviceText}>{service.blurb}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section className={`section ${styles.processBand}`}>
        <div className="container">
          <div className={styles.processHead}>
            <span className="eyebrow">How It Works</span>
            <h2 className="section-title">Our pathway to opportunity</h2>
            <p className="lead">
              A clear journey that takes a young person from undiscovered talent to working
              professional.
            </p>
          </div>
          <div className={styles.processGrid}>
            {PROCESS.map((p, i) => (
              <div
                key={p.step}
                className={`reveal-up ${styles.processCard}`}
                style={{ '--reveal-delay': `${i * 0.09}s` } as CSSProperties}
              >
                <span className={styles.processStep}>{p.step}</span>
                <h3 className={styles.processTitle}>{p.title}</h3>
                <p className={styles.processText}>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Impact / job creation highlight ---------- */}
      <section className="section">
        <div className={`container ${styles.impact}`}>
          <div className={`reveal-up ${styles.impactText}`}>
            <span className="eyebrow">Real Impact</span>
            <h2 className="section-title">Creating jobs, changing lives</h2>
            <p className={styles.impactBody}>
              By partnering with broadcasters and local authorities, Sotari Foundation
              works to create hundreds of jobs in the arts sector — proving that creativity
              is not only a calling, but a livelihood.
            </p>
            <ul className={styles.impactList}>
              <li>
                <Icon name="check" size={20} /> Industry-standard skills training
              </li>
              <li>
                <Icon name="check" size={20} /> Mentorship from working professionals
              </li>
              <li>
                <Icon name="check" size={20} /> Direct pathways into film & television
              </li>
              <li>
                <Icon name="check" size={20} /> Partnerships with local municipalities
              </li>
            </ul>
            <Link to="/contact" className="btn btn-primary">
              Become a Partner
            </Link>
          </div>
          <div
            className={`reveal-up ${styles.impactCard}`}
            style={{ '--reveal-delay': '0.12s' } as CSSProperties}
          >
            <span className={styles.impactStat}>
              <CountUp value="100s" />
            </span>
            <p>of jobs we aim to create across the arts sector</p>
            <span className={styles.impactDivider} />
            <span className={styles.impactStat}>
              <CountUp value="70+" />
            </span>
            <p>young talents already in our development database</p>
          </div>
        </div>
      </section>
    </>
  )
}
