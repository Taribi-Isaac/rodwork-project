import { useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/artisans', label: 'For Artisans' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

export default function Layout() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [])

  return (
    <div className="site-shell">
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="header-inner">
          <NavLink to="/" className="brand-lockup" aria-label="Rodwork home">
            <img src="/rodwork-logo.png" alt="" width={36} height={36} />
            <span>Rodwork</span>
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
            {menuOpen ? 'Close' : 'Menu'}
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

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/rodwork-logo.png" alt="Rodwork" width={44} height={44} />
            <p>Find skilled artisans near you. Call them directly.</p>
          </div>
          <div className="footer-col">
            <h3>Product</h3>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/artisans">For Artisans</NavLink>
            <NavLink to="/faq">FAQ</NavLink>
          </div>
          <div className="footer-col">
            <h3>Company</h3>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>
          <div className="footer-col">
            <h3>Legal</h3>
            <NavLink to="/privacy">Privacy</NavLink>
            <NavLink to="/terms">Terms</NavLink>
          </div>
        </div>
        <div className="footer-bottom">
          © 2026 Rodwork. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
