import useScrollReveal from '../hooks/useScrollReveal'
import useParallax from '../hooks/useParallax'
import styles from './ForAITeams.module.css'

interface Feature {
  icon: string
  title: string
  description: string
}

const FEATURES: Feature[] = [
  {
    icon: 'fact_check',
    title: 'Human expert judgment, not just automated scores',
    description:
      'Practicing professionals assess model responses for clinical reasoning, contextual accuracy and safety.',
  },
  {
    icon: 'medical_services',
    title: 'Starting with medicine, built to grow into new fields',
    description:
      'Our first field is healthcare, with a foundation designed to expand into additional expert domains.',
  },
  {
    icon: 'groups',
    title: 'Leadership experienced in healthcare, AI workflows and international business',
    description:
      'Combining deep experience in healthcare institutions, AI workflows, finance and global partnerships.',
  },
]

interface PipelineStep {
  number: string
  title: string
  note: string
  body: string
  tags?: string[]
  domains?: string[]
  legend?: Array<{ color: string; label: string }>
}

const PIPELINE: PipelineStep[] = [
  {
    number: '01',
    title: 'AI Teams',
    note: 'Evaluation Needs',
    body: 'AI teams bring their evaluation needs, model outputs, and domain-specific benchmarking goals.',
    tags: ['LLM Outputs', 'Clinical & Domain Tasks'],
  },
  {
    number: '02',
    title: 'Practicing Clinicians & Experts',
    note: 'Expert Judgment',
    body: 'Practicing doctors and clinicians review medical AI outputs and create clinician-reviewed evaluation data.',
    domains: ['Clinical Reasoning', 'Contextual Accuracy', 'Patient Safety'],
  },
  {
    number: '03',
    title: 'Actionable LLM Evaluation',
    note: 'Delivered Packet',
    body: 'We bring the two together and deliver expert-reviewed evaluation datasets and benchmarks your team can act on.',
    legend: [
      { color: 'var(--color-primary)', label: 'Expert Review' },
      { color: 'var(--color-primary-container)', label: 'Evaluation Datasets' },
      { color: '#4e565d', label: 'Benchmarking' },
    ],
  },
]

function ForAITeams() {
  const contentRef = useScrollReveal<HTMLDivElement>()
  const vizRef = useScrollReveal<HTMLDivElement>(0.1, 100)
  const vizParallaxRef = useParallax<HTMLDivElement>(-0.06, 18)

  return (
    <section className={styles.section} id="for-ai-teams" aria-labelledby="for-ai-teams-heading">
      <div className="container">
        <div className={styles.grid}>
          {/* Left: copy + feature list */}
          <div ref={contentRef} className={styles.content}>
            <div>
              <span className={styles.sectionLabel}>Medical AI evaluation</span>
              <h2 id="for-ai-teams-heading" className={styles.heading}>
                Clinician-reviewed evaluation for medical AI.
              </h2>
              <p className={styles.description}>
                Our first field is healthcare. Practicing doctors and clinicians review medical AI
                outputs, create clinician-reviewed evaluation data and benchmark medical LLMs on
                clinical reasoning, contextual accuracy and patient safety.
              </p>
            </div>

            {/* Feature list — icons chosen for semantic relevance (R-04) */}
            <ul className={styles.featureList} aria-label="What we provide">
              {FEATURES.map((feature) => (
                <li key={feature.title} className={styles.featureItem}>
                  <div className={styles.featureIcon}>
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                      {feature.icon}
                    </span>
                  </div>
                  <div className={styles.featureText}>
                    <h3 className={styles.featureTitle}>{feature.title}</h3>
                    <p className={styles.featureSub}>{feature.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: pipeline visualization */}
          <div ref={vizRef} className={styles.visualization}>
            <div ref={vizParallaxRef} className={styles.vizCard}>
              <div className={styles.vizHeader}>
                <span className={styles.vizTitle}>SYSTEM EVALUATION ARCHITECTURE</span>
                <span className={styles.vizVersion}>SPEC_v2.4</span>
              </div>

              {PIPELINE.map((step, index) => (
                <div key={step.number}>
                  <div className={styles.pipelineStep}>
                    <div className={styles.stepMeta}>
                      <span className={styles.stepNumber}>{step.number}</span>
                      <h4 className={styles.stepTitle}>{step.title}</h4>
                      <span className={styles.stepNote}>{step.note}</span>
                    </div>
                    <p className={styles.stepBody}>{step.body}</p>

                    {step.tags !== undefined && (
                      <div className={styles.stepTags}>
                        {step.tags.map((tag) => (
                          <span key={tag} className={styles.stepTag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {step.domains !== undefined && (
                      <div className={styles.stepDomains}>
                        {step.domains.map((domain) => (
                          <div key={domain} className={styles.domainCell}>
                            <div className={styles.domainTitle}>{domain}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {step.legend !== undefined && (
                      <div className={styles.stepLegend}>
                        {step.legend.map((item) => (
                          <span key={item.label} className={styles.legendItem}>
                            <span
                              className={styles.legendDot}
                              style={{ backgroundColor: item.color }}
                            />
                            {item.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Connecting line between steps */}
                  {index < PIPELINE.length - 1 && (
                    <div className={styles.stepConnector} aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ForAITeams

