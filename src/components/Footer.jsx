import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--color-rule)',
        paddingTop: 'var(--space-7)',
        paddingBottom: 'var(--space-5)',
        paddingLeft: 'var(--space-3)',
        paddingRight: 'var(--space-3)',
      }}
    >
      <div
        className="mx-auto grid grid-cols-1 md:grid-cols-3"
        style={{
          maxWidth: 'var(--width-standard)',
          gap: 'var(--space-5)',
        }}
      >
        {/* Column 1: Practice identity */}
        <div>
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'var(--text-h4)',
              marginBottom: 'var(--space-1)',
            }}
          >
            Jonathan Scarboro, LPC
          </p>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-small)',
              color: 'var(--color-muted)',
            }}
          >
            Licensed Professional Counselor
          </p>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-small)',
              color: 'var(--color-muted)',
            }}
          >
            JSCar Care
          </p>
        </div>

        {/* Column 2: Navigation */}
        <div className="flex flex-col" style={{ gap: 'var(--space-1)' }}>
          <Link to="/about" style={linkStyle}>About</Link>
          <Link to="/help" style={linkStyle}>What I Help With</Link>
          <Link to="/zine" style={linkStyle}>Zine</Link>
          <Link to="/rates" style={linkStyle}>Rates & FAQ</Link>
          <Link to="/book" style={linkStyle}>Book a Consultation</Link>
        </div>

        {/* Column 3: Contact */}
        <div className="flex flex-col" style={{ gap: 'var(--space-1)' }}>
          <a
            href="mailto:hi@jscar.care"
            style={linkStyle}
          >
            hi@jscar.care
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            style={linkStyle}
          >
            Psychology Today
          </a>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-small)',
              color: 'var(--color-muted)',
              marginTop: 'var(--space-2)',
            }}
          >
            In-person in North Portland · Online throughout Oregon
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div
        className="mx-auto text-center"
        style={{
          maxWidth: 'var(--width-standard)',
          marginTop: 'var(--space-5)',
          paddingTop: 'var(--space-3)',
          borderTop: '1px solid var(--color-rule)',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-micro)',
            color: 'var(--color-muted)',
          }}
        >
          © {new Date().getFullYear()} JSCar Care. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

const linkStyle = {
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-small)',
  color: 'var(--color-ink)',
  textDecoration: 'none',
}
