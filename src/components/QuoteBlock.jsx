export default function QuoteBlock({ children, cite, useAccentBg = false }) {
  return (
    <blockquote
      style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'var(--text-h3)',
        lineHeight: 'var(--leading-heading)',
        padding: 'var(--space-5)',
        marginTop: 'var(--space-5)',
        marginBottom: 'var(--space-5)',
        backgroundColor: useAccentBg ? 'var(--color-accent-soft)' : 'transparent',
      }}
    >
      <p>{children}</p>
      {cite && (
        <cite
          style={{
            display: 'block',
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-small)',
            color: 'var(--color-muted)',
            fontStyle: 'normal',
            marginTop: 'var(--space-2)',
          }}
        >
          {cite}
        </cite>
      )}
    </blockquote>
  )
}
