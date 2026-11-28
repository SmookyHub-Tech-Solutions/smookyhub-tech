import { useEffect, useRef, useState } from 'react'
import { useTheme } from './ThemeProvider'

const links = [
  { href: '/#services', label: 'Services' },
  { href: '/#projects', label: 'Work' },
  { href: '/#team', label: 'Studio' },
  { href: '/#approach', label: 'Process' },
]

export function Brand() {
  return <a href="/#top" className="brand" aria-label="Smookyhub Tech Solutions home">
    <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m11 10-6 6 6 6m10-12 6 6-6 6M19 6l-6 20" /></svg></span>
    <span className="brand-name">smookyhub<span className="brand-subtitle">TECH SOLUTIONS</span></span>
  </a>
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [hash, setHash] = useState(window.location.hash)
  const menuRef = useRef<HTMLDialogElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const { theme, toggle } = useTheme()
  const isCurrentSection = (href: string) => window.location.pathname === '/' && hash === href.slice(1)
  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    const menu = menuRef.current
    if (!menu) return
    if (!open) {
      menu.close()
      return
    }
    menu.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const desktop = window.matchMedia('(min-width: 851px)')
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false) }
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      document.body.style.overflow = previousOverflow
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [open])

  return <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
    <nav className="nav-inner" aria-label="Main navigation">
      <button ref={menuButtonRef} className="menu-toggle" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>
      </button>
      <Brand />
      <ul className="nav-links">{links.map(link => <li key={link.href}><a href={link.href} aria-current={isCurrentSection(link.href) ? 'location' : undefined}>{link.label}</a></li>)}</ul>
      <div className="nav-actions">
        <button onClick={toggle} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} className="theme-toggle">
          {theme === 'dark' ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M20 14A8.5 8.5 0 0 1 10 4a8.5 8.5 0 1 0 10 10Z"/></svg>}
        </button>
        <a href="/#contact" className="button button-small nav-cta">Let’s talk <span aria-hidden="true">+</span></a>
      </div>
    </nav>
    <dialog ref={menuRef} id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation" onClose={() => { setOpen(false); menuButtonRef.current?.focus() }} onClick={event => { if (event.target === event.currentTarget) setOpen(false) }}>
      <div className="mobile-sidebar">
        <div className="mobile-sidebar-header">
          <button className="menu-toggle" aria-label="Close menu" autoFocus onClick={() => setOpen(false)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>
          </button>
          <span>Menu</span>
        </div>
        <nav aria-label="Mobile navigation">{[...links, {href:'/#contact',label:'Start a project'}].map(link => <a key={link.href} href={link.href} aria-current={isCurrentSection(link.href) ? 'location' : undefined} onClick={() => setOpen(false)}>{link.label}</a>)}</nav>
      </div>
    </dialog>
  </header>
}
