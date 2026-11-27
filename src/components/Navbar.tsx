import { useState, useEffect, useCallback } from 'react'
import useScrollProgress from '../hooks/useScrollProgress'
import type { PageView } from './AboutUs'
import styles from './Navbar.module.css'

const LOGO_SRC = '/Logo.png'

interface NavItem {
  label: string
  href: string
  page: PageView
  sectionId: string
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Our Focus', href: '#our-focus', page: 'home', sectionId: 'our-focus' },
  { label: 'For AI Teams', href: '#for-ai-teams', page: 'home', sectionId: 'for-ai-teams' },
  { label: 'About Us', href: '#about', page: 'about', sectionId: 'about' },
  { label: 'Contact', href: '#contact', page: 'home', sectionId: 'contact' },
]

interface NavbarProps {
  currentPage: PageView
  onNavigate: (page: PageView, sectionId?: string) => void
}

function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [logoFailed, setLogoFailed] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const progressRef = useScrollProgress<HTMLDivElement>()

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, page: PageView, sectionId?: string) => {
      e.preventDefault()
      closeMenu()
      onNavigate(page, sectionId)
    },
    [closeMenu, onNavigate],
  )

  // Active section tracking when on the Home page
  useEffect(() => {
    if (currentPage === 'about') {
      setActiveSection('about')
      return
    }

    setActiveSection('')
    const observers: IntersectionObserver[] = []

    NAV_ITEMS.filter((item) => item.page === 'home').forEach(({ sectionId }) => {
      const el = document.getElementById(sectionId)
      if (el === null) return
      const obs = new IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          if (entry !== undefined && entry.isIntersecting) {
            setActiveSection(sectionId)
          }
        },
        { rootMargin: '-40% 0px -55% 0px' },
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((obs) => obs.disconnect())
  }, [currentPage])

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
      <div className={`container ${styles.inner}`}>
        {/* Logo — links to top of home page */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, 'home', 'hero')}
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

        {/* Desktop navigation (R-24: all links point to real destinations) */}
        <nav className={styles.desktopNav} aria-label="Site navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.page === 'about' && currentPage === 'about') ||
              (item.page === 'home' && currentPage === 'home' && activeSection === item.sectionId)
            return (
              <a
                key={item.sectionId}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.page, item.sectionId)}
                className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                aria-current={isActive ? 'page' : undefined}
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
            onClick={(e) => handleNavClick(e, 'home', 'contact')}
            className={styles.ctaBtn}
          >
            <span>Request a sample</span>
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
      </div>

      {/* Scroll progress bar */}
      <div className={styles.progressTrack} aria-hidden="true">
        <div ref={progressRef} className={styles.progressBar} />
      </div>

      {/* Mobile nav panel */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          className={styles.mobileMenu}
          aria-label="Mobile site navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.page === 'about' && currentPage === 'about') ||
              (item.page === 'home' && currentPage === 'home' && activeSection === item.sectionId)
            return (
              <a
                key={item.sectionId}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.page, item.sectionId)}
                className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
              >
                {item.label}
              </a>
            )
          })}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'home', 'contact')}
            className={styles.mobileCtaBtn}
          >
            Request a sample
          </a>
        </nav>
      )}
    </header>
  )
}

export default Navbar
