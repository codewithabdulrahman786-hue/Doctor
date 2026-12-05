import { useState } from 'react'
import { assets } from '../../assets/assets_frontend/assets'
import './Nav.css'

// Creating navigation links

const links = [
  { id: 'home', label: 'Home' },
  { id: 'doctors', label: 'Find a doctor' },
  { id: 'booking', label: 'Appointments' },
  { id: 'admin', label: 'Admin' },
]

const Nav = ({ onNavigate, page }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  const goTo = (nextPage) => {
    setMenuOpen(false)
    onNavigate(nextPage)
  }

  return (
    <header className="site-header">
      <div className="nav-shell">

        <button aria-label="Go to home" className="brand-button" onClick={() => goTo('home')} type="button">
          <img alt="Carely" className="brand-logo" src={assets.logo} />
        </button>

        <nav aria-label="Main navigation" className={`main-nav${menuOpen ? ' is-open' : ''}`}>
          {links.map((link) => (
            <button
              aria-current={page === link.id ? 'page' : undefined}
              className={`nav-link${page === link.id ? ' active' : ''}`}
              key={link.id}
              onClick={() => goTo(link.id)}
              type="button"
            >
              {link.label}
            </button>
          ))}
          <button className="button button-primary nav-cta" onClick={() => goTo('booking')} type="button">
            Book a visit <span aria-hidden="true">↗</span>
          </button>
        </nav>
        <div className="nav-controls">
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Nav