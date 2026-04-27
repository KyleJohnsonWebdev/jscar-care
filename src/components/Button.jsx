import { Link } from 'react-router-dom'

export default function Button({ children, to, href, variant = 'secondary', onClick, type = 'button' }) {
  const baseStyle = {
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--text-small)',
    padding: '0.75rem 1.5rem',
    border: '1px solid var(--color-ink)',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-block',
    transition: `background var(--duration-sm) var(--ease-out), color var(--duration-sm) var(--ease-out), border-color var(--duration-sm) var(--ease-out)`,
  }

  const variants = {
    secondary: {
      background: 'transparent',
      color: 'var(--color-ink)',
    },
    primary: {
      background: 'var(--color-ink)',
      color: 'var(--color-paper)',
    },
  }

  const style = { ...baseStyle, ...variants[variant] }

  // Internal link
  if (to) {
    return <Link to={to} style={style}>{children}</Link>
  }

  // External link
  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer" style={style}>{children}</a>
  }

  // Button element
  return <button type={type} onClick={onClick} style={style}>{children}</button>
}
