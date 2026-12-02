import { useState, useEffect, useCallback } from 'react'
import useScrollProgress from '../hooks/useScrollProgress'
import styles from './Navbar.module.css'

const LOGO_SRC = '/Logo.png'

interface NavItem {
  label: string
  href: string
  sectionId: string
}

const NAV_ITEMS: NavItem[] = [
  { label: 'What We Do', href: '#our-focus', sectionId: 'our-focus' },
  { label: 'Medical AI', href: '#for-ai-teams', sectionId: 'for-ai-teams' },
  { label: 'About Us', href: '#about', sectionId: 'about' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [logoFailed, setLogoFailed] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const progressRef = useScrollProgress<HTMLDivElement>()

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const scrollTo = useCallback((href: string) => {
    const target = document.querySelector(href)
    if (target !== null) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const handleLinkClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault()
      closeMenu()
      scrollTo(href)
    },
    [closeMenu, scrollTo],
  )

  // Deterministic active section tracking on scroll
  useEffect(() => {
    let rafId = 0

    const updateActive = () => {
      rafId = 0
      const marker = window.innerHeight * 0.38
      let current = ''

      for (const { sectionId } of NAV_ITEMS) {
        const el = document.getElementById(sectionId)
        if (el === null) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= marker && rect.bottom > marker) {
          current = sectionId
          break
        }
      }

      // If scrolled to the very bottom, ensure Contact is active
      if (
        current === '' &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40
      ) {
        current = 'contact'
      }

      setActiveSection(current)
    }

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateActive)
      }
    }

    updateActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [])

  // Escape closes mobile menu (R-32: dialogs closable with Escape)
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen, closeMenu])

  return (
    <header className={styles.header} role="banner">
      <div className={styles.inner}>
        {/* Logo — links to top of page */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className={styles.logo}
          aria-label="GrowaCapacity.ai — go to top"
        >
          {logoFailed ? (
            <span className={styles.logoFallback} aria-hidden="true">
              GC
            </span>
          ) : (
            <img
              src={LOGO_SRC}
              alt="GrowaCapacity.ai"
              className={styles.logoImg}
              onError={() => setLogoFailed(true)}
              width="100"
              height="100"
            />
          )}
        </a>

        {/* Desktop navigation (R-24: all links point to real sections) */}
        <nav className={styles.desktopNav} aria-label="Site navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId
            return (
              <a
                key={item.sectionId}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                aria-current={isActive ? 'true' : undefined}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Right-side actions */}
        <div className={styles.actions}>
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className={styles.ctaBtn}
          >
            <span>Get in touch</span>
            <span className={`material-symbols-outlined ${styles.ctaArrow}`} aria-hidden="true">
              arrow_forward
            </span>
          </a>

          {/* Hamburger — mobile only (R-03) */}
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* Scroll progress bar clipped inside pill */}
        <div className={styles.progressTrack} aria-hidden="true">
          <div ref={progressRef} className={styles.progressBar} />
        </div>
      </div>

      {/* Mobile nav panel */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          className={styles.mobileMenu}
          aria-label="Mobile site navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId
            return (
              <a
                key={item.sectionId}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
              >
                {item.label}
              </a>
            )
          })}
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className={styles.mobileCtaBtn}
          >
            Get in touch
          </a>
        </nav>
      )}
    </header>
  )
}

export default Navbar
