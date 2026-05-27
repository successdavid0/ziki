import { useState, useEffect } from 'react'

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <a
      href="https://calendly.com/zikispecial"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 flex items-center gap-3 font-display font-black uppercase tracking-widest text-sm px-6 py-4 transition-all duration-500"
      style={{
        backgroundColor: '#E0185A',
        color: '#F4F4F0',
        textDecoration: 'none',
        boxShadow: '0 0 30px rgba(224,24,90,0.5), 0 4px 20px rgba(0,0,0,0.4)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.95)',
        pointerEvents: visible ? 'auto' : 'none',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.backgroundColor = '#F4F4F0'
        e.currentTarget.style.color = '#0A0A0A'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.backgroundColor = '#E0185A'
        e.currentTarget.style.color = '#F4F4F0'
      }}
    >
      {/* Pulse dot */}
      <span className="relative flex h-2 w-2">
        <span
          className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
          style={{ backgroundColor: '#F4F4F0' }}
        />
        <span
          className="relative inline-flex rounded-full h-2 w-2"
          style={{ backgroundColor: '#F4F4F0' }}
        />
      </span>
      Book a Call
    </a>
  )
}
