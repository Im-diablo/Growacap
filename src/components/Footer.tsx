import { useState } from 'react'
import type { PageView } from './AboutUs'
import styles from './Footer.module.css'

const LOGO_SRC = '/Logo.png'

interface FooterProps {
  onNavigate?: (page: PageView, sectionId?: string) => void
}

function Footer({ onNavigate }: FooterProps) {
  const [logoFailed, setLogoFailed] = useState(false)

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        {/* Brand */}
        <a
          href="#hero"
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault()
              onNavigate('home', 'hero')
            }
          }}
          className={styles.brand}
          aria-label="GrowaCapacity.ai — back to top"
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
              width="68"
              height="68"
            />
          )}
        </a>

        {/* Copyright */}
        <p className={styles.copyright}>
          <span>Based in India</span>
          <span className={styles.divider} aria-hidden="true">|</span>
          <span>© 2026 GrowaCapacity.ai. All rights reserved.</span>
        </p>
      </div>
    </footer>
  )
}

export default Footer
