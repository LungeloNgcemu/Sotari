import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import logo from '../../assets/logo.png'
import Icon from '../Icon'
import { NAV_LINKS } from '../../data/site'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on route change
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.bar}`}>
        <Link to="/" className={styles.brand} aria-label="Sotari Foundation — home">
          <img src={logo} alt="Sotari Foundation" className={styles.logo} />
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ''}`
              }
            >
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link to="/contact" className={styles.cta}>
            Get Involved
            <Icon name="arrow" size={17} className={styles.ctaIcon} />
          </Link>

          <button
            className={`${styles.burger} ${open ? styles.burgerOpen : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`${styles.mobileNav} ${open ? styles.mobileOpen : ''}`}>
        <span className={styles.mobileHeading}>Menu</span>
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              `${styles.mobileLink} ${isActive ? styles.mobileActive : ''}`
            }
          >
            <span className={styles.mobileLabel}>{link.label}</span>
            <Icon name="arrow" size={16} className={styles.mobileArrow} />
          </NavLink>
        ))}
        <Link to="/contact" className={styles.mobileCta}>
          Get Involved
          <Icon name="arrow" size={17} />
        </Link>
      </div>

      {open && <div className={styles.backdrop} onClick={() => setOpen(false)} />}
    </header>
  )
}
