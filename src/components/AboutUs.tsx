import useScrollReveal from '../hooks/useScrollReveal'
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
}

const LEADERSHIP: Leader[] = [
  {
    initials: 'PG',
    name: 'Mr. Piyush Goel',
    role: 'Founder & Chairman',
    bio: 'A Chartered Accountant with a career spanning finance, healthcare and international markets since 1996. He founded a healthcare skill-development company in 2011; it got acquired in 2020. Now he is associated with a healthcare equipment export business that supplies 16 countries. He is also a trustee of a medical college and hospital.',
  },
  {
    initials: 'AG',
    name: 'Avennya Goel',
    role: 'Director, Strategy & AI Evaluation',
    bio: "Leads business strategy, service development and the company's AI evaluation work. She has worked at Mercor on AI-driven workflows and at Deloitte on financial analysis and performance evaluation, with over four years of experience across finance, analytics and AI. She holds an MBA from Babson College.",
  },
  {
    initials: 'IG',
    name: 'Isshaan Goel',
    role: 'Co-Founder, Growth & Partnerships',
    bio: "Works on growth and partnerships, reaching out to AI teams and helping build the company's network of experts. He is studying Economics and Finance at Shiv Nadar University and has led sustainability initiatives and worked on technology projects, including building machines at IIT Delhi.",
  },
]

function AboutUs() {
  const whyRef = useScrollReveal<HTMLDivElement>(0.08)
  const leadershipRef = useScrollReveal<HTMLDivElement>(0.08, 80)

  return (
    <div id="about" className={styles.wrapper}>
      {/* ── Why GrowaCapacity.ai + Mission & Vision (PDF split layout) ── */}
      <section className={styles.whySection} aria-labelledby="why-heading">
        <div className="container">
          <div ref={whyRef} className={styles.whyGrid}>
            <div className={styles.whyLeft}>
              <h2 id="why-heading" className={styles.whyHeading}>
                Why GrowaCapacity.ai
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
                  <div className={styles.leaderAvatar} aria-hidden="true">
                    {leader.initials}
                  </div>
                  <div className={styles.leaderMeta}>
                    <h3 className={styles.leaderName}>{leader.name}</h3>
                    <p className={styles.leaderRole}>{leader.role}</p>
                  </div>
                  <p className={styles.leaderBio}>{leader.bio}</p>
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
