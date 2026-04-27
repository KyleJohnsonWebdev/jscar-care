import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div style={{ paddingTop: 'var(--space-9)' }}>
      <section className="mx-auto text-center" style={{ maxWidth: 'var(--width-prose)', padding: '0 var(--space-3)' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-tight)' }}>
          You've wandered somewhere that doesn't exist.
        </h1>
        <p style={{ marginTop: 'var(--space-3)', fontFamily: 'var(--font-body)', fontSize: 'var(--text-body)' }}>
          That's okay. It happens.
        </p>
      </section>
    </div>
  )
}
