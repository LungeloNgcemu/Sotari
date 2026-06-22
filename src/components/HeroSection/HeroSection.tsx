import type { ReactNode } from 'react'
import styles from './HeroSection.module.css'

interface HeroSectionProps {
  eyebrow?: string
  title: ReactNode
  subtitle?: ReactNode
  /** Optional background image URL (served from /public). Falls back to the brand gradient. */
  bgImage?: string
  /** `page` = compact inner-page banner, `home` = tall landing hero. */
  variant?: 'page' | 'home'
  children?: ReactNode
  align?: 'center' | 'left'
}

export default function HeroSection({
  eyebrow,
  title,
  subtitle,
  bgImage,
  variant = 'page',
  children,
  align = 'center',
}: HeroSectionProps) {
  return (
    <section
      className={`${styles.hero} ${variant === 'home' ? styles.home : styles.page} ${
        align === 'left' ? styles.left : ''
      }`}
    >
      {bgImage && (
        <div
          className={styles.bg}
          style={{ backgroundImage: `url(${bgImage})` }}
          aria-hidden
        />
      )}
      <div className={styles.overlay} aria-hidden />
      <div className={styles.grid} aria-hidden />
      <div className={`container ${styles.inner}`}>
        {eyebrow && (
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden />
            {eyebrow}
          </span>
        )}
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {children && <div className={styles.actions}>{children}</div>}
      </div>

      {variant === 'home' && (
        <div className={styles.scroll} aria-hidden>
          <span className={styles.scrollMouse}>
            <span className={styles.scrollWheel} />
          </span>
          <span className={styles.scrollText}>Scroll</span>
        </div>
      )}
    </section>
  )
}
