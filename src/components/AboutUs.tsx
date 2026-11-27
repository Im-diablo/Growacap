import useScrollReveal from '../hooks/useScrollReveal'
import useParallax from '../hooks/useParallax'
import styles from './AboutUs.module.css'

export type PageView = 'home' | 'about'

interface AboutUsProps {
  onNavigate: (page: PageView, sectionId?: string) => void
}

interface Principle {
  index: string
  icon: string
  title: string
  description: string
}

const PRINCIPLES: Principle[] = [
  {
    index: '01',
    icon: 'person_check',
    title: 'Practitioner-led evaluation',
    description:
      'Every evaluation task is shaped and reviewed by practising domain experts in India who work with real-world edge cases daily.',
  },
  {
    index: '02',
    icon: 'work_history',
    title: 'Grounded in real workflows',
    description:
      'We focus on authentic, ambiguous professional work rather than synthetic prompts or isolated textbook questions.',
  },
  {
    index: '03',
    icon: 'balance',
    title: 'Independent from training',
    description:
      'Evaluation suites are kept decoupled from fine-tuning datasets so teams get an unbiased view of model capabilities.',
  },
  {
    index: '04',
    icon: 'lock',
    title: 'Shared under NDA',
    description:
      'Sample packets and evaluation data are shared directly under NDA to protect benchmark integrity for AI teams.',
  },
]

const DOMAINS = [
  { name: 'Code & Architecture', detail: 'System design, debugging, and production constraints' },
  { name: 'Finance & Quantitative', detail: 'Analytical reasoning and regulatory precision' },
  { name: 'Legal & Compliance', detail: 'Statutory interpretation and precedent nuance' },
  { name: 'Clinical & Medical', detail: 'Diagnostic pathways and real-case ambiguity' },
]

function AboutUs({ onNavigate }: AboutUsProps) {
  const heroRef = useScrollReveal<HTMLDivElement>(0.08)
  const storyRef = useScrollReveal<HTMLDivElement>(0.1, 80)
  const domainsRef = useScrollReveal<HTMLDivElement>(0.1, 120)
  const ctaRef = useScrollReveal<HTMLDivElement>(0.1, 100)
  const gridParallaxRef = useParallax<SVGSVGElement>(0.14, 36)

  return (
    <div className={styles.page}>
      {/* ── Page Header ── */}
      <section className={styles.heroSection} aria-labelledby="about-heading">
        <div className={styles.bgGeometry} aria-hidden="true">
          <svg
            ref={gridParallaxRef}
            className={styles.bgGrid}
            width="100%"
            height="100%"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="about-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                <path
                  d="M 48 0 L 0 0 0 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.75"
                  strokeDasharray="2 4"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#about-grid)" />
          </svg>
        </div>

        <div className={`container ${styles.heroInner}`}>
          <div ref={heroRef} className={styles.heroContent}>
            <button
              type="button"
              onClick={() => onNavigate('home', 'hero')}
              className={styles.backLink}
            >
              <span className={`material-symbols-outlined ${styles.backArrow}`} aria-hidden="true">
                arrow_back
              </span>
              <span>Back to overview</span>
            </button>

            <span className={styles.overline}>About GrowaCapacity.ai</span>

            <h1 id="about-heading" className={styles.heading}>
              Grounded in practice. Built for empirical AI evaluation.
            </h1>

            <p className={styles.lead}>
              GrowaCapacity.ai is based in India. We work with practising domain experts to
              identify where AI models fall short on real-world work, giving AI teams independent
              evaluation data they can trust.
            </p>
          </div>
        </div>
      </section>

      {/* ── Mission & Operating Principles ── */}
      <section className={styles.principlesSection} aria-labelledby="principles-heading">
        <div className="container">
          <div ref={storyRef} className={styles.splitGrid}>
            <div className={styles.narrativeCol}>
              <span className={styles.sectionLabel}>Why we exist</span>
              <h2 id="principles-heading" className={styles.sectionHeading}>
                Closing the gap between benchmark scores and real-world capability.
              </h2>
              <p className={styles.bodyCopy}>
                Standard benchmarks often measure surface-level pattern completion. In practice,
                AI teams need to know how models behave when confronted with messy context,
                domain-specific constraints, and multi-step professional judgment.
              </p>
              <p className={styles.bodyCopy}>
                By collaborating directly with practising specialists across India, we build
                structured evaluation data that surfaces subtle reasoning failures before models
                reach production.
              </p>
            </div>

            <div className={styles.principlesGrid}>
              {PRINCIPLES.map((item) => (
                <article key={item.index} className={styles.principleCard}>
                  <div className={styles.principleTop}>
                    <div className={styles.principleIcon}>
                      <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                        {item.icon}
                      </span>
                    </div>
                    <span className={styles.principleIndex}>{item.index}</span>
                  </div>
                  <h3 className={styles.principleTitle}>{item.title}</h3>
                  <p className={styles.principleDesc}>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Domain Coverage ── */}
      <section className={styles.domainsSection} aria-labelledby="domains-heading">
        <div className="container">
          <div ref={domainsRef} className={styles.domainsBox}>
            <div className={styles.domainsHeader}>
              <span className={styles.sectionLabel}>Practitioner network</span>
              <h2 id="domains-heading" className={styles.domainsHeading}>
                Domain expertise across core evaluation areas
              </h2>
              <p className={styles.domainsSub}>
                Based in India, collaborating with practising specialists who evaluate model outputs
                against real professional standards.
              </p>
            </div>

            <div className={styles.domainsList}>
              {DOMAINS.map((domain) => (
                <div key={domain.name} className={styles.domainCard}>
                  <h3 className={styles.domainName}>{domain.name}</h3>
                  <p className={styles.domainDetail}>{domain.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className={styles.ctaSection} aria-labelledby="about-cta-heading">
        <div className="container">
          <div ref={ctaRef} className={styles.ctaCard}>
            <div>
              <h2 id="about-cta-heading" className={styles.ctaHeading}>
                Interested in a sample?
              </h2>
              <p className={styles.ctaDesc}>
                Get in touch to explore our evaluation data. Samples are shared under NDA.
              </p>
            </div>

            <div className={styles.ctaActions}>
              <button
                type="button"
                onClick={() => onNavigate('home', 'contact')}
                className={styles.primaryBtn}
              >
                <span>Request a sample</span>
                <span className={`material-symbols-outlined ${styles.btnArrow}`} aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home', 'our-focus')}
                className={styles.secondaryBtn}
              >
                Explore our focus
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs

