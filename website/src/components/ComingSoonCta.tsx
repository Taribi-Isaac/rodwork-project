import { useId, useState, type FormEvent } from 'react'

type Props = {
  label?: string
  dark?: boolean
}

export default function ComingSoonCta({
  label = 'Get the App',
  dark = false,
}: Props) {
  const inputId = useId()
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (!email.trim()) return
    setSent(true)
  }

  return (
    <div className="cta-stack">
      <div className="cta-row">
        <button
          type="button"
          className={`btn ${dark ? 'btn-on-dark' : 'btn-primary'} is-disabled`}
          disabled
          aria-disabled="true"
        >
          {label}
        </button>
        <span className="coming-soon">Coming Soon to Play Store</span>
      </div>
      {sent ? (
        <p style={{ margin: 0, color: dark ? '#dce7ff' : 'var(--text-secondary)' }}>
          Thanks — we will notify you when Rodwork is available.
        </p>
      ) : (
        <form className="notify-form" onSubmit={onSubmit}>
          <label className="sr-only" htmlFor={inputId}>
            Email for launch notification
          </label>
          <input
            id={inputId}
            type="email"
            required
            placeholder="Notify me by email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email for launch notification"
          />
          <button type="submit" className={`btn ${dark ? 'btn-ghost-on-dark' : 'btn-secondary'}`}>
            Notify Me
          </button>
        </form>
      )}
    </div>
  )
}
