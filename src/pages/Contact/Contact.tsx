import { useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'
import HeroSection from '../../components/HeroSection/HeroSection'
import Icon from '../../components/Icon'
import { SITE, SOCIALS } from '../../data/site'
import { HERO, CONTACT } from '../../data/images'
import styles from './Contact.module.css'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // No backend yet — show a friendly confirmation. Wire up to a service later.
    setSent(true)
  }

  return (
    <>
      <HeroSection
        eyebrow="Contact Us"
        title="Let's Build Something Together"
        subtitle="Partner with us, mentor a young talent, or simply say hello — we'd love to hear from you."
        bgImage={HERO.contact}
      />

      <section className="section">
        <div className={`container ${styles.layout}`}>
          {/* ---------- Info ---------- */}
          <div className={`reveal-up ${styles.info}`}>
            <div className={`image-frame image-frame-accent ${styles.infoImage}`}>
              <img
                src={CONTACT.beside}
                alt="Young creatives at a Sotari Foundation gathering"
                loading="lazy"
              />
            </div>
            <span className="eyebrow">Get In Touch</span>
            <h2 className="section-title">We're listening</h2>
            <p className={styles.infoLead}>
              Reach out about partnerships, productions, mentorship or media enquiries. Our
              team in {SITE.location} will get back to you.
            </p>

            <ul className={styles.infoList}>
              <li>
                <span className={styles.infoIcon}>
                  <Icon name="pin" size={22} />
                </span>
                <div>
                  <strong>Visit Us</strong>
                  <p>{SITE.location}</p>
                </div>
              </li>
              <li>
                <span className={styles.infoIcon}>
                  <Icon name="mail" size={22} />
                </span>
                <div>
                  <strong>Email Us</strong>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </div>
              </li>
              <li>
                <span className={styles.infoIcon}>
                  <Icon name="phone" size={22} />
                </span>
                <div>
                  <strong>Call Us</strong>
                  <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a>
                </div>
              </li>
            </ul>

            <div className={styles.socials}>
              <span className={styles.socialLabel}>Follow our journey</span>
              <div className={styles.socialRow}>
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
          </div>

          {/* ---------- Form ---------- */}
          <div
            className={`reveal-up ${styles.formWrap}`}
            style={{ '--reveal-delay': '0.12s' } as CSSProperties}
          >
            {sent ? (
              <div className={styles.success}>
                <span className={styles.successIcon}>
                  <Icon name="check" size={36} />
                </span>
                <h3>Thank you!</h3>
                <p>
                  Your message has been received. We'll be in touch as soon as possible.
                </p>
                <button className="btn btn-outline" onClick={() => setSent(false)}>
                  Send another message
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <h3 className={styles.formTitle}>Send us a message</h3>
                <div className={styles.row}>
                  <label className={styles.field}>
                    <span>Full Name</span>
                    <input type="text" name="name" placeholder="Your name" required />
                  </label>
                  <label className={styles.field}>
                    <span>Email Address</span>
                    <input
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      required
                    />
                  </label>
                </div>
                <label className={styles.field}>
                  <span>Subject</span>
                  <input
                    type="text"
                    name="subject"
                    placeholder="How can we help?"
                    required
                  />
                </label>
                <label className={styles.field}>
                  <span>Message</span>
                  <textarea
                    name="message"
                    rows={6}
                    placeholder="Tell us a little about your enquiry…"
                    required
                  />
                </label>
                <button type="submit" className="btn btn-primary">
                  Send Message <Icon name="arrow" size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
