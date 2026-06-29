import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'
import Icon from '../Icon'
import { NAV_LINKS, SOCIALS, SITE, COUNTRIES } from '../../data/site'
import styles from './Footer.module.css'

export default function Footer() {
  const year = 2026
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // No backend yet — show a friendly confirmation. Wire to a mail service later.
    setSubscribed(true)
  }

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className={styles.footer}>
      <div className={styles.glow} aria-hidden />
      <div className={styles.texture} aria-hidden />

      {/* ---------- Newsletter ---------- */}
      <div className={`container ${styles.newsletter}`}>
        <div className={styles.newsText}>
          <h3 className={styles.newsTitle}>Join the movement</h3>
          <p className={styles.newsSub}>
            Stories of young talent, new productions and ways to get involved — straight to
            your inbox.
          </p>
        </div>

        {subscribed ? (
          <p className={styles.newsThanks}>
            <Icon name="check" size={20} /> Thank you for subscribing!
          </p>
        ) : (
          <form className={styles.newsForm} onSubmit={handleSubscribe}>
            <input
              type="email"
              required
              placeholder="Enter your email address"
              aria-label="Email address"
            />
            <button type="submit" aria-label="Subscribe">
              <span>Subscribe</span>
              <Icon name="arrow" size={18} />
            </button>
          </form>
        )}
      </div>

      {/* ---------- Main grid ---------- */}
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <img src={logo} alt="Sotari Foundation" className={styles.logo} />
          <p className={styles.about}>
            Empowering young people across Africa through skills development, music,
            performing arts, drama and film production. Founded in {SITE.founded} by{' '}
            {SITE.founder}.
          </p>
          <div className={styles.socials}>
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className={styles.social}
                aria-label={s.label}
              >
                <Icon name={s.icon} size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Explore</h4>
          <ul className={styles.linkList}>
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={styles.footLink}>
                  <span className={styles.linkArrow} aria-hidden>
                    ›
                  </span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Where We Work</h4>
          <ul className={styles.linkList}>
            {COUNTRIES.map((c) => (
              <li key={c} className={styles.geoItem}>
                <span className={styles.geoDot} aria-hidden />
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Get In Touch</h4>
          <ul className={styles.contactList}>
            <li>
              <span className={styles.contactIcon}>
                <Icon name="pin" size={18} />
              </span>
              <span>{SITE.location}</span>
            </li>
            <li>
              <span className={styles.contactIcon}>
                <Icon name="mail" size={18} />
              </span>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <span className={styles.contactIcon}>
                <Icon name="phone" size={18} />
              </span>
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a>
            </li>
          </ul>
          <Link to="/contact" className={styles.footCta}>
            Partner With Us
            <Icon name="arrow" size={17} />
          </Link>
        </div>
      </div>

      {/* ---------- Bottom bar ---------- */}
      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <Link to="/admin" className={styles.adminLink}>
            <Icon name="briefcase" size={14} /> Admin
          </Link>
          <p className={styles.credit}>Empowering Africa's youth through the arts.</p>
          <button className={styles.toTop} onClick={scrollTop} aria-label="Back to top">
            <Icon name="arrow" size={16} className={styles.toTopIcon} />
          </button>
        </div>
      </div>
    </footer>
  )
}
