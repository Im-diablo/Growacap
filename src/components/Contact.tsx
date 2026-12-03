import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import ShaderBackground from './ShaderBackground'
import styles from './Contact.module.css'

interface ContactFormState {
  name: string
  email: string
  role: string
  message: string
}

type SubmitStatus = 'idle' | 'submitted'

const ROLE_OPTIONS = [
  { value: 'ai-team', label: 'An AI team' },
  { value: 'expert', label: 'A doctor or domain professional' },
]

function Contact() {
  const splitRef = useScrollReveal<HTMLDivElement>(0.08)

  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    role: 'ai-team',
    message: '',
  })
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [nameError, setNameError] = useState(false)
  const [emailError, setEmailError] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmedName = form.name.trim()
    const trimmedEmail = form.email.trim()
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)

    const nextNameError = trimmedName === ''
    const nextEmailError =
      trimmedEmail === ''
        ? 'Please enter your work email.'
        : !isEmailValid
          ? 'Please enter a valid email address.'
          : null

    setNameError(nextNameError)
    setEmailError(nextEmailError)

    if (nextNameError || nextEmailError !== null) {
      return
    }

    setStatus('submitted')
  }

  const handleReset = () => {
    setForm({ name: '', email: '', role: 'ai-team', message: '' })
    setNameError(false)
    setEmailError(null)
    setStatus('idle')
  }

  return (
    <section className={styles.section} id="contact" aria-labelledby="contact-heading">
      <div className={styles.shaderLayer} aria-hidden="true">
        <ShaderBackground intensity={0.45} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div ref={splitRef} className={styles.splitGrid}>
          {/* ── Left: heading & audience prompts (PDF layout) ── */}
          <div className={styles.infoCol}>
            <h2 id="contact-heading" className={styles.heading}>
              Get in touch
            </h2>

            <div className={styles.audienceList}>
              <p className={styles.audienceItem}>
                <strong className={styles.audienceStrong}>AI teams:</strong> talk to us about
                evaluating your model.
              </p>
              <p className={styles.audienceItem}>
                <strong className={styles.audienceStrong}>Doctors and other professionals:</strong>{' '}
                join our network of expert reviewers.
              </p>
            </div>
          </div>

          {/* ── Right: clean contact form (PDF layout) ── */}
          <div className={styles.formCol}>
            {status === 'idle' ? (
              <form
                className={styles.form}
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
              >
                <div className={styles.fieldGroup}>
                  <label className={styles.label} htmlFor="contact-name">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className={`${styles.input} ${nameError ? styles.inputError : ''}`}
                    placeholder="Your name"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setNameError(false)
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }}
                    aria-invalid={nameError}
                    aria-describedby={nameError ? 'name-error' : undefined}
                    autoComplete="name"
                  />
                  {nameError && (
                    <p id="name-error" className={styles.fieldError} role="alert">
                      Please enter your name.
                    </p>
                  )}
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.label} htmlFor="work-email">
                    Work email
                  </label>
                  <input
                    id="work-email"
                    type="email"
                    className={`${styles.input} ${emailError !== null ? styles.inputError : ''}`}
                    placeholder="name@company.com"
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
                  {emailError !== null && (
                    <p id="email-error" className={styles.fieldError} role="alert">
                      {emailError}
                    </p>
                  )}
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.label} htmlFor="contact-role">
                    I am
                  </label>
                  <div className={styles.selectWrapper}>
                    <select
                      id="contact-role"
                      className={styles.select}
                      value={form.role}
                      onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value }))}
                    >
                      {ROLE_OPTIONS.map((opt) => (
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
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.label} htmlFor="contact-message">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    className={styles.textarea}
                    placeholder="Tell us about your evaluation needs or clinical background..."
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  />
                </div>

                <div className={styles.formActions}>
                  <button type="submit" className={styles.submitBtn}>
                    <span>Send message</span>
                    <span
                      className={`material-symbols-outlined ${styles.submitArrow}`}
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </button>
                </div>
              </form>
            ) : (
              <div className={styles.confirmation} role="status" aria-live="polite">
                <div className={styles.checkCircle} aria-hidden="true">
                  <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>
                    check_circle
                  </span>
                </div>
                <h3 className={styles.confirmTitle}>Message received</h3>
                <p className={styles.confirmDesc}>
                  Thank you for reaching out to GrowaCapacity.ai. Our team will review your note and
                  follow up directly.
                </p>
                <button className={styles.resetBtn} onClick={handleReset} type="button">
                  Send another message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
