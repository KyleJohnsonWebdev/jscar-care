import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'About', path: '/about' },
  { label: 'Approach', path: '/about/approach' },
  { label: 'What I Help With', path: '/help' },
  { label: 'Zine', path: '/zine' },
  { label: 'Rates & FAQ', path: '/rates' },
  { label: 'Book', path: '/book' },
]

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor: 'var(--color-paper)',
        borderBottom: '1px solid var(--color-rule)',
      }}
    >
      <nav
        className="flex items-center justify-between mx-auto px-[var(--space-3)] py-[var(--space-2)]"
        style={{ maxWidth: 'var(--width-wide)' }}
      >
        {/* Wordmark */}
        <Link
          to="/"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'var(--text-h4)',
            color: 'var(--color-ink)',
            textDecoration: 'none',
          }}
        >
          jscar.care
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center" style={{ gap: 'var(--space-4)' }}>
          {navLinks.map(({ label, path }) => (
            <Link
              key={path}
              to={path}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-small)',
                color: location.pathname === path
                  ? 'var(--color-accent)'
                  : 'var(--color-ink)',
                textDecoration: 'none',
                transition: `color var(--duration-xs) var(--ease-out)`,
              }}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          style={{
            background: 'none',
            border: '1px solid var(--color-ink)',
            padding: '0.5rem',
            cursor: 'pointer',
            lineHeight: 1,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-small)',
              color: 'var(--color-ink)',
            }}
          >
            {menuOpen ? '✕' : '☰'}
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 flex flex-col items-center justify-center"
          style={{
            backgroundColor: 'var(--color-paper)',
            gap: 'var(--space-4)',
          }}
        >
          {navLinks.map(({ label, path }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-h3)',
                color: location.pathname === path
                  ? 'var(--color-accent)'
                  : 'var(--color-ink)',
                textDecoration: 'none',
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
