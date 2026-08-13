import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'

const links = [
  { to: '/work', label: 'Work' },
  { to: '/upcoming', label: 'Upcoming' },
  { to: '/studio', label: 'Studio' },
  { to: '/contact', label: 'Enquire' },
]

export default function Layout() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className={`site-header${solid || open ? ' is-solid' : ''}`}>
        <NavLink to="/" className="brand" aria-label="Simplex Design home">
          <img src="/assets/brand/C1F88AE2-E90E-4A9C-9F86-EC4936811E60.png" alt="" />
          <span className="brand-text">
            <strong>Simplex</strong>
            <span>Design</span>
          </span>
        </NavLink>
        <button
          className={`menu-toggle${open ? ' is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
        </button>
      </header>
      <nav id="site-nav" className={`nav${open ? ' open' : ''}`}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (link.to === '/contact' ? 'nav-cta' : isActive ? 'active' : '')}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      <main id="main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="footer-top">
          <div className="brand">
            <img src="/assets/brand/C1F88AE2-E90E-4A9C-9F86-EC4936811E60.png" alt="" />
            <span className="brand-text">
              <strong>Simplex Design</strong>
              <span>Toronto · Tehran</span>
            </span>
          </div>
          <nav>
            <NavLink to="/work">Work</NavLink>
            <NavLink to="/upcoming">Upcoming</NavLink>
            <NavLink to="/studio">Studio</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <a href="https://www.instagram.com/simplexdesign/" target="_blank" rel="noreferrer">
              Instagram
            </a>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Simplex Design Inc. All rights reserved.</span>
          <span>Design-build · Custom homes · Renovation</span>
        </div>
      </footer>
    </>
  )
}
