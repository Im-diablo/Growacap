import useScrollReveal from '../hooks/useScrollReveal'
import styles from './OurFocus.module.css'

interface ServicePillar {
  index: string
  title: string
  description: string
}

const PILLARS: ServicePillar[] = [
  {
    index: '01',
    title: 'Expert review of AI outputs',
    description:
      'Professionals assess model responses for reasoning, accuracy and safety in their field.',
  },
  {
    index: '02',
    title: 'AI evaluation datasets',
    description: 'Custom evaluation sets created and reviewed by domain experts.',
  },
  {
    index: '03',
    title: 'AI benchmarking',
    description: 'Custom benchmarks and clear frameworks for measuring real-world performance.',
  },
]

function OurFocus() {
  const whoRef = useScrollReveal<HTMLDivElement>(0.08)
  const whatRef = useScrollReveal<HTMLDivElement>(0.08, 60)

  return (
    <div id="our-focus">
      {/* ── Who we are (clean horizontal split) ── */}
      <section className={styles.whoSection} aria-labelledby="who-heading">
        <div className="container">
          <div ref={whoRef} className={styles.whoGrid}>
            <h2 id="who-heading" className={styles.whoHeading}>
              Who we are
            </h2>
            <p className={styles.whoCopy}>
              GrowaCapacity.ai is an AI evaluation company based in India, working with AI teams
              worldwide. We supply expert data and human-in-the-loop evaluation from practicing
              professionals. We are starting with medical AI and will expand into more fields.
            </p>
          </div>
        </div>
      </section>

      {/* ── What we do (3 numbered cards) ── */}
      <section className={styles.whatSection} aria-labelledby="what-heading">
        <div className="container">
          <div ref={whatRef}>
            <h2 id="what-heading" className={styles.whatHeading}>
              What we do
            </h2>

            <div className={styles.pillarsGrid}>
              {PILLARS.map((pillar) => (
                <article key={pillar.index} className={styles.pillarCard}>
                  <span className={styles.pillarIndex}>{pillar.index}</span>
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                  <p className={styles.pillarDescription}>{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default OurFocus
