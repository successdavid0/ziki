function SocialLink({ name, handle, href, icon, accent, description }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-5 p-6 transition-all duration-300"
      style={{
        backgroundColor: '#111111',
        border: '1px solid rgba(255,255,255,0.08)',
        textDecoration: 'none',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = accent + '60'
        e.currentTarget.style.transform = 'translateX(4px)'
        e.currentTarget.style.backgroundColor = accent + '08'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
        e.currentTarget.style.transform = 'translateX(0)'
        e.currentTarget.style.backgroundColor = '#111111'
      }}
    >
      {/* Icon */}
      <div
        className="shrink-0 w-12 h-12 flex items-center justify-center"
        style={{ backgroundColor: accent + '15', color: accent }}
      >
        {icon}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div
          className="font-display font-black text-base"
          style={{ color: '#F4F4F0' }}
        >
          {name}
        </div>
        <div
          className="text-sm mt-0.5"
          style={{ color: accent }}
        >
          {handle}
        </div>
        {description && (
          <div
            className="text-xs mt-1"
            style={{ color: 'rgba(244,244,240,0.4)' }}
          >
            {description}
          </div>
        )}
      </div>

      {/* Arrow */}
      <div
        className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
        style={{ color: accent }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
          <path d="M7 17L17 7M17 7H7M17 7v10" />
        </svg>
      </div>
    </a>
  )
}

export default function Contact() {
  const socials = [
    {
      name: 'X / Twitter',
      handle: '@zikispecial',
      href: 'https://x.com/zikispecial',
      accent: '#F4F4F0',
      description: 'Main feed — design work, Web3 takes, space announcements',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.741l7.73-8.835L1.254 2.25H8.08l4.256 5.628 5.91-5.628zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: 'Discord',
      handle: 'zikispecial',
      href: 'https://discord.com/users/zikispecial',
      accent: '#5865F2',
      description: 'DMs open for collab enquiries and project discussions',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.082.115 18.105.133 18.12a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      ),
    },
    {
      name: 'Telegram',
      handle: '@zikispecial',
      href: 'https://t.me/zikispecial',
      accent: '#26A5E4',
      description: 'Quick collabs, ambassador enquiries, and project briefs',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      handle: '@zikispecial',
      href: 'https://instagram.com/zikispecial',
      accent: '#E0185A',
      description: 'Design previews, behind the scenes, and visual content',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
  ]

  return (
    <>
      {/* ── PAGE HEADER ── */}
      <section
        className="pt-36 pb-20 relative overflow-hidden"
        style={{ backgroundColor: '#0A0A0A' }}
      >
        {/* Grid BG */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />
        {/* Glow */}
        <div
          className="absolute top-0 left-1/3 w-96 h-96 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(224,24,90,0.1) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-10 relative">
          <p className="section-label mb-6">Get In Touch</p>
          <h1
            className="font-display font-black leading-none"
            style={{
              fontSize: 'clamp(3rem, 9vw, 8rem)',
              color: '#F4F4F0',
              letterSpacing: '-0.03em',
            }}
          >
            LET'S
            <span
              className="block"
              style={{
                WebkitTextStroke: '2px #E0185A',
                color: 'transparent',
              }}
            >
              CONNECT.
            </span>
          </h1>
          <p
            className="mt-8 text-xl max-w-xl leading-relaxed"
            style={{ color: 'rgba(244,244,240,0.55)' }}
          >
            Ready to build something unforgettable? Let's go.
          </p>
        </div>
      </section>

      {/* ── BOOKING CTA ── */}
      <section
        className="py-20 relative overflow-hidden"
        id="booking"
        style={{
          backgroundColor: '#E0185A',
        }}
      >
        {/* Subtle pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />

        <div className="max-w-4xl mx-auto px-6 md:px-10 relative text-center">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 font-display font-bold text-xs uppercase tracking-widest"
            style={{
              backgroundColor: 'rgba(0,0,0,0.2)',
              color: '#F4F4F0',
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: '#F4F4F0', animation: 'pulse 2s infinite' }}
            />
            Open for New Projects
          </div>

          <h2
            className="font-display font-black leading-tight mb-6"
            style={{
              fontSize: 'clamp(2rem, 5vw, 4.5rem)',
              color: '#F4F4F0',
            }}
          >
            Book a Call.
            <br />
            Let's Make It Happen.
          </h2>

          <p
            className="text-lg mb-10 max-w-lg mx-auto"
            style={{ color: 'rgba(244,244,240,0.8)' }}
          >
            Whether it's a brand project, space hosting, or an ambassador
            partnership — one conversation is all it takes to start.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://calendly.com/zikispecial"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display font-black uppercase tracking-widest px-10 py-5 text-base transition-all duration-300 active:scale-95"
              style={{
                backgroundColor: '#0A0A0A',
                color: '#F4F4F0',
                textDecoration: 'none',
                display: 'inline-block',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = '#F4F4F0'
                e.currentTarget.style.color = '#0A0A0A'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = '#0A0A0A'
                e.currentTarget.style.color = '#F4F4F0'
              }}
            >
              📅 Book on Calendly
            </a>
            <a
              href="https://t.me/zikispecial"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display font-black uppercase tracking-widest px-10 py-5 text-base transition-all duration-300 active:scale-95"
              style={{
                backgroundColor: 'transparent',
                color: '#F4F4F0',
                textDecoration: 'none',
                display: 'inline-block',
                border: '2px solid rgba(244,244,240,0.6)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = 'rgba(244,244,240,0.15)'
                e.currentTarget.style.borderColor = '#F4F4F0'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.borderColor = 'rgba(244,244,240,0.6)'
              }}
            >
              ✉️ DM on Telegram
            </a>
          </div>

          <p
            className="mt-8 text-sm"
            style={{ color: 'rgba(244,244,240,0.5)' }}
          >
            ✦ Booking link to be confirmed — Calendly/Cal.com setup in progress
          </p>
        </div>
      </section>

      {/* ── SOCIAL LINKS ── */}
      <section
        className="py-20"
        style={{ backgroundColor: '#0A0A0A' }}
      >
        <div className="max-w-3xl mx-auto px-6 md:px-10">
          <p className="section-label text-center mb-4">Find Me Online</p>
          <h2
            className="font-display font-black text-center mb-12"
            style={{
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              color: '#F4F4F0',
            }}
          >
            All the Places I{' '}
            <span style={{ color: '#00C8D4' }}>Exist.</span>
          </h2>

          <div className="flex flex-col gap-3">
            {socials.map(social => (
              <SocialLink key={social.name} {...social} />
            ))}
          </div>

          <p
            className="mt-6 text-center text-xs"
            style={{ color: 'rgba(244,244,240,0.25)' }}
          >
            ✦ All social handles to be confirmed and linked — placeholder URLs above
          </p>
        </div>
      </section>

      {/* ── CLOSING LINE ── */}
      <section
        className="py-20"
        style={{
          backgroundColor: '#111111',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div className="max-w-3xl mx-auto px-6 md:px-10 text-center">
          <h2
            className="font-display font-black"
            style={{
              fontSize: 'clamp(1.8rem, 4vw, 3.5rem)',
              color: '#F4F4F0',
            }}
          >
            Ready to build something{' '}
            <span style={{ color: '#E0185A' }}>unforgettable?</span>
          </h2>
          <p
            className="mt-4 text-2xl font-display font-bold"
            style={{ color: 'rgba(244,244,240,0.5)' }}
          >
            Let's go.
          </p>
          <div className="mt-10">
            <a
              href="https://calendly.com/zikispecial"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-base px-12 py-5"
            >
              Book a Call →
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
