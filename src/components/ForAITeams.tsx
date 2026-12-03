import useScrollReveal from '../hooks/useScrollReveal'
import styles from './ForAITeams.module.css'

interface HowStep {
  title: string
  description: string
}

const HOW_STEPS: HowStep[] = [
  {
    title: 'AI teams',
    description: 'Bring their evaluation needs.',
  },
  {
    title: 'Practicing experts',
    description: 'Bring their professional judgment.',
  },
  {
    title: 'GrowaCapacity.ai',
    description: 'Delivers expert-reviewed results.',
  },
]

function ForAITeams() {
  const medicalRef = useScrollReveal<HTMLDivElement>(0.08)
  const howRef = useScrollReveal<HTMLDivElement>(0.08, 60)

  return (
    <div id="for-ai-teams">
      {/* ── Medical AI evaluation (Dark Navy #102A43 editorial band) ── */}
      <section className={styles.medicalSection} aria-labelledby="medical-heading">
        <div className="container">
          <div ref={medicalRef} className={styles.medicalGrid}>
            <div>
              <span className={styles.medicalOverline}>OUR FIRST FIELD</span>
              <h2 id="medical-heading" className={styles.medicalHeading}>
                Medical AI evaluation
              </h2>
            </div>

            <p className={styles.medicalCopy}>
              Our first field is healthcare. Practicing doctors and clinicians review medical AI
              outputs, create clinician-reviewed evaluation data and benchmark medical LLMs on
              clinical reasoning, contextual accuracy and patient safety.
            </p>
          </div>
        </div>
      </section>

      {/* ── How it works (3-column horizontal step bar) ── */}
      <section className={styles.howSection} id="how-it-works" aria-labelledby="how-heading">
        <div className="container">
          <div ref={howRef}>
            <h2 id="how-heading" className={styles.howHeading}>
              How it works
            </h2>
            <p className={styles.howSub}>
              We bring the two together and deliver expert-reviewed LLM evaluation your team can act
              on.
            </p>

            <div className={styles.stepsGrid}>
              {HOW_STEPS.map((step) => (
                <div key={step.title} className={styles.stepItem}>
                  <div className={styles.stepRule} aria-hidden="true" />
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ForAITeams
