import useScrollReveal from '../hooks/useScrollReveal'
import styles from './AboutUs.module.css'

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
    bio: 'A Chartered Accountant with a career spanning finance, healthcare and international markets since 1996. He founded a healthcare skill-development company, acquired in 2020, and is associated with a healthcare equipment export business that supplies 16 countries. He is also a trustee of a medical college and hospital.',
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
  const whoRef = useScrollReveal<HTMLDivElement>(0.08)
  const leadershipRef = useScrollReveal<HTMLDivElement>(0.08, 80)

  return (
    <div id="about" className={styles.wrapper}>
      {/* ── Who we are & Mission / Vision ── */}
      <section className={styles.whoSection} aria-labelledby="about-heading">
        <div className="container">
          <div ref={whoRef} className={styles.whoContainer}>
            <div className={styles.narrativeHeader}>
              <span className={styles.sectionLabel}>Who we are</span>
              <h2 id="about-heading" className={styles.sectionHeading}>
                An AI evaluation company based in India, working with AI teams worldwide.
              </h2>
              <p className={styles.lead}>
                We supply expert data and human-in-the-loop evaluation from practicing
                professionals. We are starting with medical AI and will expand into more fields.
              </p>
            </div>

            <div className={styles.mvGrid} aria-label="Mission and Vision">
              <article className={styles.mvCard}>
                <div className={styles.mvTop}>
                  <div className={styles.mvIcon} aria-hidden="true">
                    <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>
                      flag
                    </span>
                  </div>
                  <span className={styles.mvLabel}>Mission</span>
                </div>
                <p className={styles.mvText}>
                  To make sure AI is evaluated on expert reasoning, contextual accuracy and
                  real-world performance.
                </p>
              </article>

              <article className={styles.mvCard}>
                <div className={styles.mvTop}>
                  <div className={styles.mvIcon} aria-hidden="true">
                    <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>
                      visibility
                    </span>
                  </div>
                  <span className={styles.mvLabel}>Vision</span>
                </div>
                <p className={styles.mvText}>
                  To build a globally recognized Indian enterprise in AI evaluation.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section className={styles.leadershipSection} aria-labelledby="leadership-heading">
        <div className="container">
          <div ref={leadershipRef} className={styles.leadershipBox}>
            <div className={styles.domainsHeader}>
              <span className={styles.sectionLabel}>Leadership</span>
              <h2 id="leadership-heading" className={styles.domainsHeading}>
                Experienced across healthcare, finance, AI workflows and international business.
              </h2>
              <p className={styles.domainsSub}>
                Our leadership brings together experience in healthcare, finance, AI workflows and
                international business.
              </p>
            </div>

            <div className={styles.leadershipGrid}>
              {LEADERSHIP.map((leader) => (
                <article key={leader.name} className={styles.leaderCard}>
                  <div className={styles.leaderHeader}>
                    <div className={styles.leaderAvatar} aria-hidden="true">
                      {leader.initials}
                    </div>
                    <div>
                      <h3 className={styles.leaderName}>{leader.name}</h3>
                      <p className={styles.leaderRole}>{leader.role}</p>
                    </div>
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
