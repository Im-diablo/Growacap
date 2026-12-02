import useScrollReveal from '../hooks/useScrollReveal'
import useParallax from '../hooks/useParallax'
import ShaderBackground from './ShaderBackground'
import styles from './Hero.module.css'

function Hero() {
  const contentRef = useScrollReveal<HTMLDivElement>(0.08)
  const visualRef = useScrollReveal<HTMLDivElement>(0.08, 120)
  const glowParallaxRef = useParallax<HTMLDivElement>(0.18, 44)
  const gridParallaxRef = useParallax<SVGSVGElement>(0.08, 24)
  const cardParallaxRef = useParallax<HTMLDivElement>(-0.07, 18)

  const handleCta = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className={styles.section} id="hero" aria-labelledby="hero-heading">
      {/* Subtle technical ambient background geometry
          Reason (R-07, R-31): precision-grid pattern establishes Precision Tech identity
          from DESIGN.md "Purity and Precision / mathematical proportions". Opacity 40%,
          dash-pattern — present but non-dominant. */}
      <div className={styles.bgGeometry} aria-hidden="true">
        <ShaderBackground />
        <div ref={glowParallaxRef} className={styles.bgGlow} />
        <svg
          ref={gridParallaxRef}
          className={styles.bgGrid}
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeDasharray="2 4"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>
          {/* ── Left: copy & CTA ── */}
          <div ref={contentRef} className={styles.content}>
            {/* Overline badge — from Stitch design.
                Note R-09: label topic overlaps headline; kept per user design direction (R-37).
                Using --color-primary (darker blue) for WCAG AA compliance on tinted bg (R-25). */}
            <div className={`${styles.badge} ${styles.stagger1}`}>
              <span className={styles.badgeDot} aria-hidden="true" />
              <span className={styles.badgeText}>HUMAN EXPERT AI EVALUATION</span>
            </div>

            <h1 id="hero-heading" className={`${styles.heading} ${styles.stagger2}`}>
              Expert AI evaluation, by the professionals who do the work.
            </h1>

            <p className={`${styles.description} ${styles.stagger3}`}>
              GrowaCapacity.ai provides human expert evaluation for AI models and LLMs. Practicing
              professionals review your model&apos;s outputs, build evaluation datasets and
              benchmark its performance, so you know how it holds up in the real world.
            </p>

            {/* CTA row */}
            <div className={`${styles.ctaRow} ${styles.stagger4}`}>
              <a href="#contact" onClick={handleCta} className={styles.ctaBtn}>
                <span>Get in touch</span>
                <span
                  className={`material-symbols-outlined ${styles.ctaArrow}`}
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </a>

              <div className={styles.trustNote}>
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: '18px', color: 'var(--color-primary-container)' }}
                  aria-hidden="true"
                >
                  public
                </span>
                <span>Based in India, working with AI teams worldwide.</span>
              </div>
            </div>

            {/* Technical metadata bar — Geist monospace, communicates data provenance */}
            <div
              className={`${styles.metaBar} ${styles.stagger5}`}
              aria-label="Data context: location, methodology"
            >
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>LOC</span>
                <span className={styles.metaValue}>INDIA / GLOBAL</span>
              </div>
              <span className={styles.metaSep} aria-hidden="true">/</span>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>FIRST FIELD</span>
                <span className={`${styles.metaValue} ${styles.metaBlue}`}>MEDICAL AI</span>
              </div>
              <span className={styles.metaSep} aria-hidden="true">/</span>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>METHOD</span>
                <span className={styles.metaValue}>HUMAN-IN-THE-LOOP</span>
              </div>
            </div>
          </div>

          {/* ── Right: abstract evaluation schematic ── */}
          <div ref={visualRef} className={styles.visual}>
            <div ref={cardParallaxRef} className={styles.visualCard} aria-hidden="true">
              {/* Coordinate grid schematic — represents evaluation methodology, not generic decoration */}
              <svg
                className={styles.schematic}
                viewBox="0 0 600 450"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Abstract evaluation methodology diagram"
              >
                <line
                  x1="40"
                  y1="225"
                  x2="560"
                  y2="225"
                  stroke="currentColor"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <line
                  x1="300"
                  y1="40"
                  x2="300"
                  y2="410"
                  stroke="currentColor"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <circle
                  cx="300"
                  cy="225"
                  r="160"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.6"
                  className={styles.orbitRing}
                />
                <circle
                  cx="300"
                  cy="225"
                  r="90"
                  stroke="currentColor"
                  strokeDasharray="2 4"
                  strokeWidth="1"
                  opacity="0.8"
                  className={styles.orbitRingReverse}
                />
                <path
                  d="M120 120 L260 190 L340 190 L480 130"
                  stroke="#2563EB"
                  strokeDasharray="6 6"
                  strokeWidth="1.5"
                  opacity="0.85"
                  className={styles.signalPath}
                />
                <path
                  d="M130 330 L270 260 L340 260 L470 320"
                  stroke="#2563EB"
                  strokeDasharray="6 6"
                  strokeWidth="1.5"
                  opacity="0.7"
                  className={styles.signalPathReverse}
                />
                <path d="M300 90 L300 360" stroke="#2563EB" strokeWidth="1.5" opacity="0.5" />
                <circle cx="300" cy="225" r="8" fill="#2563EB" />
                <circle
                  cx="300"
                  cy="225"
                  r="24"
                  stroke="#2563EB"
                  strokeOpacity="0.35"
                  strokeWidth="1.25"
                  className={styles.radarRing}
                />
                <circle
                  cx="300"
                  cy="225"
                  r="40"
                  stroke="#2563EB"
                  strokeOpacity="0.18"
                  strokeWidth="1"
                  className={styles.radarRingDelayed}
                />
              </svg>

              {/* Floating info panels */}
              <div className={styles.panelsLayer}>
                {/* Top row */}
                <div className={styles.panelsRow}>
                  <div className={styles.infoPanel}>
                    <span
                      className={styles.panelDot}
                      style={{ backgroundColor: 'var(--color-primary-container)' }}
                    />
                    <div>
                      <div className={styles.panelTitle}>Human Ground Truth</div>
                      <div className={styles.panelSub}>Verified practitioner inputs</div>
                    </div>
                  </div>
                  <div className={styles.infoPanel}>
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: '16px', color: 'var(--color-primary-container)' }}
                    >
                      tune
                    </span>
                    <div>
                      <div className={styles.panelTitle}>Domain Nuance</div>
                      <div className={styles.panelSub}>Contextual edge validation</div>
                    </div>
                  </div>
                </div>

                {/* Mid axis labels */}
                <div className={styles.panelsMid}>
                  <div className={styles.axisTag}>
                    <span className={styles.axisLabel}>AXIS_01</span>
                    <span className={`${styles.axisValue} ${styles.axisBlue}`}>EMPIRICAL_PRECISION</span>
                  </div>
                  <div className={styles.axisTag}>
                    <span className={styles.axisLabel}>DELTA</span>
                    <span className={styles.axisValue}>FAILURE_MAPPING</span>
                  </div>
                </div>

                {/* Bottom row */}
                <div className={`${styles.panelsRow} ${styles.panelsRowEnd}`}>
                  <div className={styles.infoPanel}>
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: '16px', color: 'var(--color-secondary-text)' }}
                    >
                      psychology_alt
                    </span>
                    <div>
                      <div className={styles.panelTitle}>Real-World Rigor</div>
                      <div className={styles.panelSub}>Operational workflows</div>
                    </div>
                  </div>
                  <div className={styles.infoPanel}>
                    <div className={styles.pingWrapper}>
                      <span className={styles.pingDot} />
                    </div>
                    <div>
                      <div className={styles.panelTitle}>Benchmark Delta</div>
                      <div className={styles.panelSub}>Symptom vs Root Gap</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

