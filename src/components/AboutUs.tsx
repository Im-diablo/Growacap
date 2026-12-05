import useScrollReveal from '../hooks/useScrollReveal'
import PersonPortrait from './PersonPortrait'
import styles from './AboutUs.module.css'

const WHY_POINTS = [
  'Human expert judgment, not just automated scores',
  'Starting with medicine, built to grow into new fields',
  'Leadership experienced in healthcare, AI workflows and international business',
]

interface Leader {
  initials: string
  name: string
  role: string
  bio: string
  imageSrc?: string
  imageAlt?: string
}

const LEADERSHIP: Leader[] = [
  {
    initials: 'PG',
    name: 'Mr. Piyush Goel',
    role: 'Founder & Chairman',
    imageSrc: '/images/PiyushGoel.webp',
    imageAlt: 'Mr. Piyush Goel, Founder & Chairman',
    bio: 'A Chartered Accountant with a career spanning finance, healthcare and international markets since 1996. He founded a healthcare skill-development company, acquired in 2020 by a prominent Parsi business conglomerate in India. He is also cofounder of a healthcare equipment export business, which supplies equipment across 16 countries, including to the World Health Organization (WHO). He is also a trustee of Muzaffarnagar Medical College & Hospital.',
  },
  {
    initials: 'AG',
    name: 'Avennya Goel',
    role: 'Director, Growth & Partnerships',
    imageSrc: '/images/AvennyaGoel.webp',
    imageAlt: 'Avennya Goel, Director, Growth & Partnerships',
    bio: "Leads growth and partnerships, reaching out to AI teams and helping build the company's network of experts. She has worked at Mercor on AI-driven workflows and at Deloitte on financial analysis and performance evaluation, with over four years of experience across finance, analytics and AI. She holds an MBA from Babson College.",
  },
]

const EXPERT_PANEL: Leader[] = [
  {
    initials: 'ST',
    name: 'Sanju Thomas',
    role: 'Expert panel member',
    imageSrc: '/images/SanjuThomas.webp',
    imageAlt: 'Sanju Thomas, Expert panel member',
    bio: 'Dental surgeon (BDS, Mysore; postgraduate degree in Dental Clinical Sciences, Queen Mary University of London) with an MBA. Former Managing Director & CEO of the Tamil Nadu Apex Skill Development Centre for Health Care (2021–2026) and member of the Research Ethics panel at Queen Mary University of London (2022–2025).',
  },
]

function AboutUs() {
  const whyRef = useScrollReveal<HTMLDivElement>(0.08)
  const leadershipRef = useScrollReveal<HTMLDivElement>(0.08, 80)
  const expertPanelRef = useScrollReveal<HTMLDivElement>(0.08, 80)

  return (
    <div id="about" className={styles.wrapper}>
      {/* ── Why growacap.ai + Mission & Vision (PDF split layout) ── */}
      <section className={styles.whySection} aria-labelledby="why-heading">
        <div className="container">
          <div ref={whyRef} className={styles.whyGrid}>
            <div className={styles.whyLeft}>
              <h2 id="why-heading" className={styles.whyHeading}>
                Why growacap.ai
              </h2>
              <ul className={styles.whyList}>
                {WHY_POINTS.map((point) => (
                  <li key={point} className={styles.whyItem}>
                    <span className={styles.whyBullet} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.mvStack} aria-label="Mission and Vision">
              <article className={styles.mvCard}>
                <span className={styles.mvLabel}>MISSION</span>
                <p className={styles.mvText}>
                  To make sure AI is evaluated on expert reasoning, contextual accuracy and
                  real-world performance.
                </p>
              </article>

              <article className={styles.mvCard}>
                <span className={styles.mvLabel}>VISION</span>
                <p className={styles.mvText}>
                  To build a globally recognized Indian enterprise in AI evaluation.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section className={styles.leadershipSection} id="leadership" aria-labelledby="leadership-heading">
        <div className="container">
          <div ref={leadershipRef} className={styles.leadershipBox}>
            <div className={styles.leadershipHeader}>
              <h2 id="leadership-heading" className={styles.leadershipHeading}>
                Leadership
              </h2>
              <p className={styles.leadershipSub}>
                Our leadership brings together experience in healthcare, finance, AI workflows and
                international business.
              </p>
            </div>

            <div className={styles.leadershipGrid}>
              {LEADERSHIP.map((leader) => (
                <article key={leader.name} className={styles.leaderCard}>
                  <div className={styles.leaderTop}>
                    <PersonPortrait
                      name={leader.name}
                      initials={leader.initials}
                      imageSrc={leader.imageSrc}
                      imageAlt={leader.imageAlt}
                      size="lg"
                      tone="navy"
                    />
                    <div className={styles.leaderMeta}>
                      <h3 className={styles.leaderName}>{leader.name}</h3>
                      <p className={styles.leaderRole}>{leader.role}</p>
                    </div>
                  </div>
                  <div className={styles.cardDivider} aria-hidden="true" />
                  <p className={styles.leaderBio}>{leader.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Expert panel ── */}
      <section
        className={`${styles.leadershipSection} ${styles.expertSection}`}
        id="expert-panel"
        aria-labelledby="expert-panel-heading"
      >
        <div className="container">
          <div ref={expertPanelRef} className={styles.leadershipBox}>
            <div className={styles.leadershipHeader}>
              <h2 id="expert-panel-heading" className={styles.leadershipHeading}>
                Expert panel
              </h2>
              <p className={styles.leadershipSub}>
                Practicing clinicians and healthcare leaders who review our evaluations.
              </p>
            </div>

            <div className={styles.expertGrid}>
              {EXPERT_PANEL.map((member) => (
                <article key={member.name} className={`${styles.leaderCard} ${styles.expertCard}`}>
                  <div className={styles.expertMedia}>
                    <PersonPortrait
                      name={member.name}
                      initials={member.initials}
                      imageSrc={member.imageSrc}
                      imageAlt={member.imageAlt}
                      size="lg"
                      tone="cobalt"
                    />
                  </div>
                  <div className={styles.expertBody}>
                    <div className={styles.leaderMeta}>
                      <h3 className={styles.leaderName}>{member.name}</h3>
                      <p className={styles.leaderRole}>{member.role}</p>
                    </div>
                    <div className={styles.cardDivider} aria-hidden="true" />
                    <p className={styles.leaderBio}>{member.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs
