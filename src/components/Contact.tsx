import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import ShaderBackground from './ShaderBackground'
import styles from './Contact.module.css'

interface SampleRequest {
  email: string
  domain: string
}

type SubmitStatus = 'idle' | 'submitted'

const DOMAIN_OPTIONS = [
  { value: 'ai-team-medical', label: 'AI Team — Medical AI / Clinical LLM Evaluation' },
  { value: 'ai-team-datasets', label: 'AI Team — Custom Evaluation Datasets & Benchmarking' },
  { value: 'ai-team-other', label: 'AI Team — Other Domain Evaluation' },
  { value: 'expert-doctor', label: 'Doctor / Clinician — Join Expert Reviewer Network' },
  { value: 'expert-other', label: 'Other Domain Professional — Join Expert Network' },
]

function Contact() {
  const cardRef = useScrollReveal<HTMLDivElement>(0.1)

  const [form, setForm] = useState<SampleRequest>({ email: '', domain: '' })
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [emailError, setEmailError] = useState<string | null>(null)
  const [domainError, setDomainError] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmedEmail = form.email.trim()
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    const nextEmailError =
      trimmedEmail === ''
        ? 'Please enter your work email.'
        : !isEmailValid
          ? 'Please enter a valid email address.'
          : null
    const nextDomainError = form.domain === ''

    setEmailError(nextEmailError)
    setDomainError(nextDomainError)

    if (nextEmailError !== null || nextDomainError) {
      return
    }

    setStatus('submitted')
  }

  const handleReset = () => {
    setForm({ email: '', domain: '' })
    setEmailError(null)
    setDomainError(false)
    setStatus('idle')
  }

  return (
    <section className={styles.section} id="contact" aria-labelledby="contact-heading">
      <div className={styles.shaderLayer} aria-hidden="true">
        <ShaderBackground intensity={0.65} />
      </div>
      <div className={`container ${styles.inner}`}>
        <div ref={cardRef} className={styles.card}>
          {/* Header */}
          <div className={styles.cardHeader}>
            <div className={styles.iconCircle} aria-hidden="true">
              <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>
                folder_zip
              </span>
            </div>
            <h2 id="contact-heading" className={styles.heading}>
              Get in touch
            </h2>
            <p className={styles.description}>
              AI teams: talk to us about evaluating your model. Doctors and other professionals:
              join our network of expert reviewers.
            </p>
          </div>

          {status === 'idle' ? (
            /* ── Sample request form (R-26: controlled form with real validation + success state) ── */
            <form
              className={styles.form}
              onSubmit={handleSubmit}
              noValidate
              aria-label="Sample request form"
            >
              {/* Work Email */}
              <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="work-email">
                  Work Email
                </label>
                <div className={styles.inputWrapper}>
                  <span
                    className={`material-symbols-outlined ${styles.inputIcon}`}
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <input
                    id="work-email"
                    type="email"
                    className={`${styles.input} ${emailError !== null ? styles.inputError : ''}`}
                    placeholder="name@company.ai"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setEmailError(null)
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }}
                    aria-invalid={emailError !== null}
                    aria-describedby={emailError !== null ? 'email-error' : undefined}
                    autoComplete="email"
                  />
                </div>
                {emailError !== null && (
                  <p id="email-error" className={styles.fieldError} role="alert">
                    {emailError}
                  </p>
                )}
              </div>

              {/* Inquiry Type / Focus */}
              <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="domain-focus">
                  How can we help?
                </label>
                <div className={styles.inputWrapper}>
                  <span
                    className={`material-symbols-outlined ${styles.inputIcon}`}
                    aria-hidden="true"
                  >
                    tune
                  </span>
                  <select
                    id="domain-focus"
                    className={`${styles.select} ${domainError ? styles.selectError : ''}`}
                    value={form.domain}
                    onChange={(e) => {
                      setDomainError(false)
                      setForm((prev) => ({ ...prev, domain: e.target.value }))
                    }}
                    aria-invalid={domainError}
                    aria-describedby={domainError ? 'domain-error' : undefined}
                  >
                    <option value="" disabled>
                      Select AI team inquiry or expert reviewer role
                    </option>
                    {DOMAIN_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <span
                    className={`material-symbols-outlined ${styles.selectChevron}`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </div>
                {domainError && (
                  <p id="domain-error" className={styles.fieldError} role="alert">
                    Please select an inquiry type.
                  </p>
                )}
              </div>

              {/* Submit + trust note */}
              <div className={styles.formActions}>
                <button type="submit" className={styles.submitBtn}>
                  <span>Get in touch</span>
                  <span
                    className={`material-symbols-outlined ${styles.submitArrow}`}
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>

                <div className={styles.trustNote}>
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: '18px', color: 'var(--color-primary-container)' }}
                    aria-hidden="true"
                  >
                    public
                  </span>
                  <span>Based in India | Working with AI teams worldwide.</span>
                </div>
              </div>
            </form>
          ) : (
            /* ── Success confirmation (R-27: success state) ── */
            <div className={styles.confirmation} role="status" aria-live="polite">
              <div className={styles.checkCircle} aria-hidden="true">
                <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>
                  check_circle
                </span>
              </div>
              <h3 className={styles.confirmTitle}>Request received</h3>
              <p className={styles.confirmDesc}>
                Thank you. We review inquiries directly and share tailored sample evaluation packets
                under NDA.
              </p>
              <button className={styles.resetBtn} onClick={handleReset} type="button">
                Submit another request
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact

