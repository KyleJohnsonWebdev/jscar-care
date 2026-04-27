export default function Home() {
  return (
    <div style={{ paddingTop: 'var(--space-9)' }}>
      <section className="mx-auto px-[var(--space-3)]" style={{ maxWidth: 'var(--width-wide)' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-tight)', letterSpacing: 'var(--tracking-tight)' }}>
          Therapy for Men Who Feel Stuck — But Don't Want to Stay That Way
        </h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-lead)', marginTop: 'var(--space-3)', maxWidth: 'var(--width-prose)' }}>
          Practical, straightforward therapy for creative and thoughtful men in Portland and across Oregon.
        </p>
      </section>
    </div>
  )
}
