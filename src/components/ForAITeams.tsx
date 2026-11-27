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
    title: 'Objective verification',
    description:
      'Evaluation suites decoupled from fine-tuning datasets, providing unbiased performance truth across mission-critical execution.',
  },
  {
    icon: 'warning',
    title: 'Real-world failure mode discovery',
    description:
      'Systematic pinpointing of subtle hallucinations, domain-specific edge fractures, and fragile multi-step reasoning breakdowns.',
  },
  {
    icon: 'groups',
    title: 'High-fidelity expert consensus',
    description:
      'Evaluations backed by cross-verified practitioner consensus in India, delivering nuanced critique grounded in true professional standards.',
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
    title: 'Input Evaluation Suite',
    note: 'Raw Task Spec',
    body: 'Domain tasks calibrated to simulate multi-layered technical, quantitative, and legal workflows.',
    tags: ['Real-World Artifacts', 'Ambiguous Contexts'],
  },
  {
    number: '02',
    title: 'Expert Verification Layer',
    note: 'Domain Specialists',
    body: 'Practicing specialists in India execute empirical cross-validation, annotating failure modes and cognitive blindspots.',
    domains: ['Clinical / Med', 'Code / Eng', 'Finance & Law'],
  },
  {
    number: '03',
    title: 'Capability Diagnostic Matrix',
    note: 'Delivered Packet',
    body: 'Granular accuracy metrics, reasoning breakdown logs, and edge-failure heatmaps formatted for ML research teams.',
    legend: [
      { color: 'var(--color-primary)', label: 'Reasoning Drift' },
      { color: 'var(--color-primary-container)', label: 'Edge Fractures' },
      { color: '#4e565d', label: 'Consensus Deltas' },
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
              <span className={styles.sectionLabel}>For AI teams</span>
              <h2 id="for-ai-teams-heading" className={styles.heading}>
                Independent, expert-led evaluation data to better understand model capabilities.
              </h2>
              <p className={styles.description}>
                Leading frontier labs and enterprise AI developers require uncompromised
                verification. We surface precise capability thresholds without vendor distortion,
                speculative benchmarks, or synthetic noise.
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

