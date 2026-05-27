import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(10,10,10,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : 'none',
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">
        {/* Logo */}
        <Link
          to="/"
          className="font-display font-black text-xl uppercase tracking-widest"
          style={{ color: '#F4F4F0', textDecoration: 'none' }}
        >
          Ziki<span style={{ color: '#E0185A' }}>special</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="font-display font-bold text-sm uppercase tracking-widest transition-colors duration-200"
              style={{
                color: location.pathname === to ? '#E0185A' : '#F4F4F0',
                textDecoration: 'none',
              }}
            >
              {label}
            </Link>
          ))}
          <a
            href="#booking"
            className="btn-primary text-sm"
            style={{ textDecoration: 'none' }}
          >
            Book a Call
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className="block w-6 h-0.5 transition-all duration-300"
            style={{
              backgroundColor: '#F4F4F0',
              transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none',
            }}
          />
          <span
            className="block w-6 h-0.5 transition-all duration-300"
            style={{
              backgroundColor: '#F4F4F0',
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block w-6 h-0.5 transition-all duration-300"
            style={{
              backgroundColor: '#F4F4F0',
              transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
            }}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className="md:hidden transition-all duration-300 overflow-hidden"
        style={{
          maxHeight: menuOpen ? '300px' : '0',
          backgroundColor: 'rgba(10,10,10,0.98)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="px-6 py-6 flex flex-col gap-6">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="font-display font-bold text-lg uppercase tracking-widest"
              style={{
                color: location.pathname === to ? '#E0185A' : '#F4F4F0',
                textDecoration: 'none',
              }}
            >
              {label}
            </Link>
          ))}
          <a
            href="#booking"
            className="btn-primary text-center"
            style={{ textDecoration: 'none' }}
          >
            Book a Call
          </a>
        </div>
      </div>
    </header>
  )
}
