import { useEffect, useState } from 'react'
import { useTheme } from './ThemeProvider'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Testimonials' },
  { href: '#team', label: 'Team' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-base/90 backdrop-blur border-b border-line' : 'border-b border-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#top" className="font-display font-semibold text-lg text-text tracking-tight">
          SmookyHub Tech Solutions<span className="text-amber">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="annotation text-[12px] text-muted hover:text-amber transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="annotation text-[12px] text-muted hover:text-amber transition-colors px-2 py-1"
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <a
            href="#contact"
            className="annotation text-[12px] border border-amber-dim text-amber px-4 py-2 hover:bg-amber-soft transition-colors"
          >
            Start a project
          </a>
        </div>

        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="text-muted hover:text-amber transition-colors text-lg"
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <button
            className="text-text"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="6" y1="18" x2="18" y2="6" />
              </svg>
            ) : (
              <>
                <span className="block w-6 h-px bg-current mb-1.5" />
                <span className="block w-6 h-px bg-current mb-1.5" />
                <span className="block w-4 h-px bg-current" />
              </>
            )}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden bg-panel border-t border-line px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="annotation text-[12px] text-muted hover:text-amber"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="annotation text-[12px] text-amber border border-amber-dim px-4 py-2 w-fit"
          >
            Start a project
          </a>
        </div>
      )}
    </header>
  )
}
