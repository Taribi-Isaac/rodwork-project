import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import StoreBadges from './StoreBadges'
import { COMPANY } from '../lib/site'

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/providers', label: 'For Providers' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

export default function Layout() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="header-inner">
          <NavLink to="/" className="brand-lockup" aria-label="Rodwork home">
            <img
              src="/rodwork-logo-light.png"
              alt=""
              width={168}
              height={54}
              decoding="async"
            />
          </NavLink>

          <nav className="nav-desktop" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? 'active' : undefined)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <nav
          className={`nav-mobile${menuOpen ? ' open' : ''}`}
          aria-label="Mobile"
        >
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main id="main" className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <img
              src="/rodwork-logo-light.png"
              alt="Rodwork"
              width={180}
              height={58}
              decoding="async"
            />
            <p className="footer-tagline">
              Find local providers near you. Call them directly.
            </p>
            <StoreBadges />
          </div>
          <div className="footer-col">
            <h3>Product</h3>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/providers">For Providers</NavLink>
            <NavLink to="/how-it-works">How it works</NavLink>
            <NavLink to="/faq">FAQ</NavLink>
          </div>
          <div className="footer-col">
            <h3>Company</h3>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>
          <div className="footer-col">
            <h3>Legal</h3>
            <NavLink to="/privacy">Privacy Policy</NavLink>
            <NavLink to="/terms">Terms &amp; Conditions</NavLink>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © 2026 {COMPANY.legalName}. Rodwork is a product of{' '}
            {COMPANY.legalName}, Nigeria.
          </p>
        </div>
      </footer>
    </div>
  )
}
