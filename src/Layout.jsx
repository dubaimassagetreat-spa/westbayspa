import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { SITE, services } from './site.js'

const nav = [
  ['/', 'Home'], ['/#about', 'About Us'], ['/#services', 'Services'], ['/#prices', 'Prices'],
  ['/our-therapists/', 'Therapists'], ['/gallery/', 'Gallery'], ['/#contacts', 'Contacts'],
]

export const WhatsAppIcon = () => (
  <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" width="24" height="24">
    <path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.5L3 29l6.7-1.7c1.9 1 4.1 1.6 6.3 1.6 7.2 0 13-5.8 13-13S23.2 3 16 3zm0 23.7c-2 0-3.9-.5-5.6-1.5l-.4-.2-4 1 1.1-3.9-.3-.4A10.7 10.7 0 0 1 5.3 16C5.3 10.1 10.1 5.3 16 5.3S26.7 10.1 26.7 16 21.9 26.7 16 26.7zm5.9-8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.5 5.6 4.9.8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" />
  </svg>
)

export default function Layout({ children }) {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()
  useEffect(() => setOpen(false), [pathname, hash])

  return (
    <>
      <header className="header">
        <div className="header-bar">
          <Link to="/" className="logo" aria-label="WestBay SPA home">
            <img src="/img/logo.webp" alt="WestBay SPA | Massage Center Abu Dhabi" width="240" height="183" />
          </Link>
          <nav className={open ? 'nav open' : 'nav'} aria-label="Main menu">
            {nav.map(([to, label]) => (
              <Link key={to} to={to}>{label}</Link>
            ))}
            <a className="nav-phone" href={SITE.tel}>{SITE.phone}</a>
          </nav>
          <a className="header-phone" href={SITE.tel}>{SITE.phone}</a>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
        <a className="addr-bar" href={SITE.map} target="_blank" rel="noopener noreferrer">{SITE.shortAddress}</a>
      </header>

      <main>{children}</main>

      <footer className="footer" id="contacts">
        <div className="wrap footer-grid">
          <div>
            <img className="footer-logo" src="/img/logo.webp" alt="WestBay SPA" width="240" height="183" loading="lazy" />
            <p className="social">
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            </p>
          </div>
          <div>
            <h2>Quick Links</h2>
            <ul>
              {nav.slice(0, 6).map(([to, label]) => (
                <li key={to}><Link to={to}>{label}</Link></li>
              ))}
              <li><Link to="/cookie-policy/">Cookie Policy</Link></li>
              <li><Link to="/privacy-policy/">Privacy Policy</Link></li>
              <li><Link to="/terms-of-use/">Terms of Use</Link></li>
            </ul>
          </div>
          <div>
            <h2>Massages</h2>
            <ul>
              {services.map((s) => (
                <li key={s.slug}><Link to={`/services/${s.slug}/`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Contacts</h2>
            <ul>
              <li><a href={SITE.tel}>{SITE.phone}</a></li>
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><a href={SITE.map} target="_blank" rel="noopener noreferrer">{SITE.address}</a></li>
              <li>{SITE.hours}</li>
            </ul>
          </div>
        </div>
      </footer>

      <a className="wa-float" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <WhatsAppIcon /><span>WhatsApp</span>
      </a>
    </>
  )
}
