export default function Section({ children, heading, intro, width = 'prose', className = '' }) {
  const maxWidth = {
    prose: 'var(--width-prose)',
    standard: 'var(--width-standard)',
    wide: 'var(--width-wide)',
  }

  return (
    <section
      className={className}
      style={{
        paddingTop: 'var(--space-7)',
        paddingBottom: 'var(--space-7)',
        paddingLeft: 'var(--space-3)',
        paddingRight: 'var(--space-3)',
        marginLeft: 'auto',
        marginRight: 'auto',
        maxWidth: maxWidth[width] || maxWidth.prose,
      }}
    >
      {heading && (
        <h2
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'var(--text-h2)',
            lineHeight: 'var(--leading-heading)',
            marginBottom: intro ? 'var(--space-3)' : 'var(--space-4)',
          }}
        >
          {heading}
        </h2>
      )}
      {intro && (
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-lead)',
            lineHeight: 'var(--leading-body)',
            marginBottom: 'var(--space-4)',
            maxWidth: 'var(--width-prose)',
          }}
        >
          {intro}
        </p>
      )}
      <div>{children}</div>
    </section>
  )
}
