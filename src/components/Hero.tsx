import useScrollReveal from '../hooks/useScrollReveal'
import useParallax from '../hooks/useParallax'
import ShaderBackground from './ShaderBackground'
import styles from './Hero.module.css'

const EVALUATION_CHECKS = [
  {
    title: 'Expert reasoning',
    description: 'Does the model reach its answer the way a professional would?',
  },
  {
    title: 'Contextual accuracy',
    description: 'Is the answer right for this situation and this setting?',
  },
  {
    title: 'Real-world performance',
    description: 'Does it hold up on the messy cases experts actually see?',
  },
]

function Hero() {
  const contentRef = useScrollReveal<HTMLDivElement>(0.08)
  const cardRef = useScrollReveal<HTMLDivElement>(0.08, 120)
  const cardParallaxRef = useParallax<HTMLDivElement>(-0.06, 16)

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className={styles.section} id="hero" aria-labelledby="hero-heading">
      <div className={styles.bgGeometry} aria-hidden="true">
        <ShaderBackground />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>
          {/* ── Left: copy & dual CTAs (PDF layout) ── */}
          <div ref={contentRef} className={styles.content}>
            <span className={`${styles.overline} ${styles.stagger1}`}>
              HUMAN EXPERT EVALUATION FOR AI
            </span>

            <h1 id="hero-heading" className={`${styles.heading} ${styles.stagger2}`}>
              Expert AI evaluation, by the professionals who do the work.
            </h1>

            <p className={`${styles.description} ${styles.stagger3}`}>
              GrowaCapacity.ai provides human expert evaluation for AI models and LLMs. Practicing
              professionals review your model&apos;s outputs, build evaluation datasets and
              benchmark its performance, so you know how it holds up in the real world.
            </p>

            <div className={`${styles.ctaRow} ${styles.stagger4}`}>
              <a href="#contact" onClick={scrollToContact} className={styles.ctaBtn}>
                <span>Talk to us</span>
                <span
                  className={`material-symbols-outlined ${styles.ctaArrow}`}
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </a>

              <a href="#contact" onClick={scrollToContact} className={styles.secondaryBtn}>
                Join as an expert
              </a>
            </div>
          </div>

          {/* ── Right: Dark Navy Checks Card (PDF layout, #102A43 brand navy) ── */}
          <div ref={cardRef} className={styles.visual}>
            <div ref={cardParallaxRef} className={styles.checksCard}>
              <span className={styles.checksLabel}>EVERY EVALUATION CHECKS</span>
              <ul className={styles.checksList}>
                {EVALUATION_CHECKS.map((item) => (
                  <li key={item.title} className={styles.checkItem}>
                    <span
                      className={`material-symbols-outlined ${styles.checkIcon}`}
                      aria-hidden="true"
                    >
                      check
                    </span>
                    <div>
                      <h2 className={styles.checkTitle}>{item.title}</h2>
                      <p className={styles.checkDesc}>{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
