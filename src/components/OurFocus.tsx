import useScrollReveal from '../hooks/useScrollReveal'
import useParallax from '../hooks/useParallax'
import styles from './OurFocus.module.css'

interface Pillar {
  index: string
  tag: string
  icon: string
  title: string
  description: string
  footerLeft: string
  footerRight: string
}

const PILLARS: Pillar[] = [
  {
    index: '01',
    tag: 'OUTPUT REVIEW',
    icon: 'verified_user',
    title: 'Expert review of AI outputs',
    description:
      'Practicing professionals assess model responses for reasoning, accuracy and safety in their field.',
    footerLeft: 'Review Layer',
    footerRight: 'Practicing Experts',
  },
  {
    index: '02',
    tag: 'DATASETS',
    icon: 'hub',
    title: 'AI evaluation datasets',
    description:
      'Custom evaluation sets created and reviewed by domain experts to reflect real-world complexity.',
    footerLeft: 'Data Protocol',
    footerRight: 'Domain-Reviewed',
  },
  {
    index: '03',
    tag: 'BENCHMARKING',
    icon: 'analytics',
    title: 'AI benchmarking',
    description:
      'Custom benchmarks and clear frameworks for measuring real-world performance across your models.',
    footerLeft: 'Framework',
    footerRight: 'Real-World Rigor',
  },
]

function OurFocus() {
  const headerRef = useScrollReveal<HTMLDivElement>()
  const pillarsRef = useScrollReveal<HTMLDivElement>(0.08, 80)
  const convergenceRef = useScrollReveal<HTMLDivElement>(0.08, 120)
  const diagramParallaxRef = useParallax<HTMLDivElement>(-0.06, 16)

  return (
    <section className={styles.section} id="our-focus" aria-labelledby="our-focus-heading">
      <div className="container">
        {/* Section header */}
        <div ref={headerRef} className={styles.header}>
          <span className={styles.sectionLabel}>What we do</span>
          <h2 id="our-focus-heading" className={styles.heading}>
            Human-in-the-loop evaluation from practicing professionals.
          </h2>
        </div>

        {/* 3 pillar cards
            Reason (R-14, R-31): 3 cards for 3 actual pillars — not arbitrary.
            Same structure serves parallel content hierarchy. Footer row differentiates each. */}
        <div ref={pillarsRef} className={styles.pillarsGrid}>
          {PILLARS.map((pillar) => (
            <article key={pillar.index} className={styles.pillarCard}>
              <div>
                <div className={styles.iconWrapper}>
                  <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>
                    {pillar.icon}
                  </span>
                </div>

                <div className={styles.pillarMeta}>
                  <span className={styles.pillarIndex}>{pillar.index}</span>
                  <span className={styles.pillarSep} aria-hidden="true">/</span>
                  <span className={styles.pillarTag}>{pillar.tag}</span>
                </div>

                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                <p className={styles.pillarDescription}>{pillar.description}</p>
              </div>

              <div className={styles.pillarFooter}>
                <span className={styles.footerLeft}>{pillar.footerLeft}</span>
                <span className={styles.footerRight}>{pillar.footerRight}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Methodology convergence diagram */}
        <div ref={convergenceRef} className={styles.convergence}>
          <div className={styles.convergenceText}>
            <span className={styles.convergenceLabel}>How it works</span>
            <h4 className={styles.convergenceTitle}>Actionable expert-reviewed LLM evaluation</h4>
            <p className={styles.convergenceDesc}>
              AI teams bring their evaluation needs. Practicing experts bring their professional
              judgment. We bring the two together and deliver expert-reviewed LLM evaluation your
              team can act on.
            </p>
          </div>

          {/* Convergence vector — abstract synthesis diagram */}
          <div ref={diagramParallaxRef} className={styles.convergenceDiagram}>
            <svg
              className={styles.convergenceSvg}
              viewBox="0 0 620 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Convergence synthesis diagram"
              role="img"
            >
              <g stroke="currentColor" strokeWidth="1.5">
                <circle cx="50" cy="50" r="16" fill="#eff4ff" stroke="#2563eb" />
                <path d="M50 42 L50 58 M42 50 L58 50" stroke="#2563eb" strokeWidth="1.5" />
                <path
                  d="M70 50 C 160 50, 180 50, 240 50"
                  stroke="#49607c"
                  strokeDasharray="4 4"
                  className={styles.flowLine}
                />
                <path
                  d="M50 20 C 140 20, 190 40, 240 50"
                  stroke="#2563eb"
                  strokeDasharray="3 4"
                  opacity="0.7"
                  className={styles.flowLineSlow}
                />
                <path
                  d="M50 80 C 140 80, 190 60, 240 50"
                  stroke="#2563eb"
                  strokeDasharray="3 4"
                  opacity="0.7"
                  className={styles.flowLineSlow}
                />
                <rect x="240" y="32" width="110" height="36" rx="6" fill="#2563eb" stroke="#004ac6" />
                <path
                  d="M350 50 L440 50"
                  stroke="#2563eb"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  className={styles.flowLine}
                />
                <circle
                  cx="470"
                  cy="50"
                  r="18"
                  fill="#d3e4fe"
                  stroke="#2563eb"
                  className={styles.outputRing}
                />
                <circle cx="470" cy="50" r="8" fill="#2563eb" />
              </g>
              <text
                fill="#ffffff"
                fontFamily="Geist, monospace"
                fontSize="11"
                fontWeight="600"
                textAnchor="middle"
                x="295"
                y="54"
              >
                SYNTHESIS
              </text>
              <text
                fill="#0b1c30"
                fontFamily="Geist, monospace"
                fontSize="12"
                fontWeight="600"
                x="496"
                y="54"
              >
                CAPACITY MATRIX
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OurFocus

