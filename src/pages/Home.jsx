import { Link } from 'react-router-dom'
import pfp from '../assets/pfp.jpg'

// Placeholder design work — replace with real assets
const portfolioPieces = [
  {
    id: 1,
    title: 'MetaVerse Brand Identity',
    category: 'Brand Design',
    accent: '#E0185A',
    description: 'Complete visual identity for a Web3 gaming project',
  },
  {
    id: 2,
    title: 'NFT Collection Art Direction',
    category: 'Art Direction',
    accent: '#00C8D4',
    description: '10k generative NFT collection visual system',
  },
  {
    id: 3,
    title: 'DAO Community Branding',
    category: 'Brand Design',
    accent: '#D4FF00',
    description: 'Governance token and community visual language',
  },
  {
    id: 4,
    title: 'Web3 Space Hosting',
    category: 'Space Host',
    accent: '#E0185A',
    description: 'Twitter/X space covering major NFT drops',
  },
]

function HeroPlaceholderPhoto() {
  return (
    <div
      className="relative w-full aspect-square max-w-sm mx-auto"
      style={{
        border: '1px solid rgba(224,24,90,0.3)',
        overflow: 'hidden',
      }}
    >
      {/* Real profile photo */}
      <img
        src={pfp}
        alt="Ziki — Creative Director & Brand Designer"
        className="w-full h-full object-cover object-top"
        style={{ display: 'block' }}
      />

      {/* Decorative corner accents */}
      <div
        className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2"
        style={{ borderColor: '#E0185A' }}
      />
      <div
        className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2"
        style={{ borderColor: '#00C8D4' }}
      />
      <div
        className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2"
        style={{ borderColor: '#00C8D4' }}
      />
      <div
        className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2"
        style={{ borderColor: '#E0185A' }}
      />

      {/* Glow effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 40%, rgba(224,24,90,0.08) 0%, transparent 70%)',
        }}
      />
    </div>
  )
}

function PortfolioCard({ piece }) {
  return (
    <div
      className="group relative overflow-hidden cursor-pointer transition-all duration-500"
      style={{
        backgroundColor: '#111111',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = piece.accent + '60'
        e.currentTarget.style.transform = 'translateY(-4px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {/* Placeholder image area */}
      <div
        className="aspect-video w-full relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${piece.accent}15 0%, #111 100%)`,
        }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ color: piece.accent + '40' }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
            <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
          </svg>
        </div>
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${piece.accent}20 0%, transparent 70%)`,
          }}
        />
      </div>

      <div className="p-5">
        <span
          className="text-xs font-display font-bold uppercase tracking-widest"
          style={{ color: piece.accent }}
        >
          {piece.category}
        </span>
        <h3
          className="font-display font-black text-lg mt-2 mb-1"
          style={{ color: '#F4F4F0' }}
        >
          {piece.title}
        </h3>
        <p className="text-sm" style={{ color: 'rgba(244,244,240,0.5)' }}>
          {piece.description}
        </p>
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
        style={{ backgroundColor: piece.accent }}
      />
    </div>
  )
}

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex items-center pt-20 overflow-hidden"
        style={{ backgroundColor: '#0A0A0A' }}
      >
        {/* Background grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />

        {/* Glow blobs */}
        <div
          className="absolute top-1/4 right-0 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(224,24,90,0.12) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(0,200,212,0.08) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-10 w-full py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text side */}
            <div className="order-2 lg:order-1">
              <div className="section-label mb-6 flex items-center gap-3">
                <span
                  className="inline-block w-8 h-px"
                  style={{ backgroundColor: '#00C8D4' }}
                />
                Brand & Graphic Designer · Web3 · NFT
              </div>

              <h1
                className="font-display font-black leading-none"
                style={{
                  fontSize: 'clamp(3rem, 8vw, 7rem)',
                  color: '#F4F4F0',
                  letterSpacing: '-0.02em',
                }}
              >
                ZIKI
                <span
                  className="block"
                  style={{
                    WebkitTextStroke: '2px #E0185A',
                    color: 'transparent',
                  }}
                >
                  SPECIAL
                </span>
              </h1>

              <p
                className="mt-8 text-xl md:text-2xl font-display font-semibold leading-tight max-w-lg"
                style={{ color: 'rgba(244,244,240,0.85)' }}
              >
                I design brands that{' '}
                <span style={{ color: '#E0185A' }}>live on-chain</span>
                {' '}and{' '}
                <span style={{ color: '#00C8D4' }}>in the crowd.</span>
              </p>

              <p
                className="mt-5 text-base leading-relaxed max-w-md"
                style={{ color: 'rgba(244,244,240,0.5)' }}
              >
                Bold visuals. Strong identity. Web3-native creative direction for
                gaming projects, NFT collections, DAOs, and communities that want to
                stand out.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="https://calendly.com/zikispecial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  id="booking"
                >
                  Book a Call
                </a>
                <a
                  href="#work"
                  className="btn-outline"
                >
                  See My Work
                </a>
              </div>

              {/* Stats row */}
              <div className="mt-14 flex gap-10">
                {[
                  { value: '50+', label: 'Projects Delivered' },
                  { value: '30+', label: 'Spaces Hosted' },
                  { value: '3+', label: 'Years in Web3' },
                ].map(({ value, label }) => (
                  <div key={label}>
                    <div
                      className="font-display font-black text-3xl"
                      style={{ color: '#E0185A' }}
                    >
                      {value}
                    </div>
                    <div
                      className="text-xs font-display uppercase tracking-wider mt-1"
                      style={{ color: 'rgba(244,244,240,0.4)' }}
                    >
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Photo side */}
            <div className="order-1 lg:order-2 relative">
              <div
                className="absolute -inset-4 rounded-lg pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 50% 50%, rgba(224,24,90,0.1) 0%, transparent 60%)',
                }}
              />
              <HeroPlaceholderPhoto />

              {/* Floating badge */}
              <div
                className="absolute -bottom-4 -left-4 px-5 py-3 font-display font-bold text-sm uppercase tracking-widest"
                style={{
                  backgroundColor: '#E0185A',
                  color: '#F4F4F0',
                }}
              >
                Space Host 🎙️
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span
            className="text-xs font-display uppercase tracking-widest"
            style={{ color: 'rgba(244,244,240,0.3)' }}
          >
            Scroll
          </span>
          <div
            className="w-px h-12"
            style={{
              background: 'linear-gradient(to bottom, rgba(224,24,90,0.8), transparent)',
            }}
          />
        </div>
      </section>

      {/* ── MARQUEE STRIP ── */}
      <div
        className="py-4 overflow-hidden"
        style={{
          backgroundColor: '#E0185A',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <div
          className="flex whitespace-nowrap"
          style={{
            animation: 'marquee 20s linear infinite',
          }}
        >
          {Array.from({ length: 3 }).map((_, i) => (
            <span
              key={i}
              className="font-display font-black text-sm uppercase tracking-widest mr-12 inline-flex gap-12"
              style={{ color: '#F4F4F0' }}
            >
              <span>Brand Design</span>
              <span style={{ color: 'rgba(244,244,240,0.5)' }}>✦</span>
              <span>NFT Art Direction</span>
              <span style={{ color: 'rgba(244,244,240,0.5)' }}>✦</span>
              <span>Space Hosting</span>
              <span style={{ color: 'rgba(244,244,240,0.5)' }}>✦</span>
              <span>Web3 Ambassador</span>
              <span style={{ color: 'rgba(244,244,240,0.5)' }}>✦</span>
              <span>Visual Identity</span>
              <span style={{ color: 'rgba(244,244,240,0.5)' }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── PORTFOLIO PREVIEW ── */}
      <section
        id="work"
        className="py-24"
        style={{ backgroundColor: '#0A0A0A' }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <p className="section-label mb-4">Selected Work</p>
              <h2
                className="font-display font-black leading-none"
                style={{
                  fontSize: 'clamp(2rem, 5vw, 4rem)',
                  color: '#F4F4F0',
                }}
              >
                Design That{' '}
                <span style={{ color: '#E0185A' }}>Hits Different.</span>
              </h2>
            </div>
            <Link
              to="/about"
              className="btn-outline self-start md:self-auto shrink-0"
              style={{ textDecoration: 'none' }}
            >
              View Full Story
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {portfolioPieces.map(piece => (
              <PortfolioCard key={piece.id} piece={piece} />
            ))}
          </div>

          <p
            className="mt-8 text-center text-sm"
            style={{ color: 'rgba(244,244,240,0.3)' }}
          >
            ✦ Full portfolio & case studies coming — portfolio assets being finalised
          </p>
        </div>
      </section>

      {/* ── ROLES STRIP ── */}
      <section
        className="py-20"
        style={{ backgroundColor: '#111111', borderTop: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <p className="section-label text-center mb-12">What I Do</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                role: 'Brand & Graphic Designer',
                icon: '🎨',
                accent: '#E0185A',
                description:
                  'Visual identities, NFT art direction, token brand systems, and full brand guidelines for Web3 projects.',
              },
              {
                role: 'Space Host',
                icon: '🎙️',
                accent: '#00C8D4',
                description:
                  'Hosting and moderating Twitter/X Spaces for NFT drops, DAO governance, and community events.',
              },
              {
                role: 'Ambassador',
                icon: '⚡',
                accent: '#D4FF00',
                description:
                  'Representing brands authentically in the Web3 Gaming and NFT ecosystem with real community reach.',
              },
            ].map(({ role, icon, accent, description }) => (
              <div
                key={role}
                className="p-8 relative overflow-hidden group transition-all duration-300"
                style={{
                  backgroundColor: '#0A0A0A',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = accent + '50'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                }}
              >
                <div
                  className="text-4xl mb-5"
                  style={{ display: 'inline-block' }}
                >
                  {icon}
                </div>
                <h3
                  className="font-display font-black text-xl mb-3"
                  style={{ color: accent }}
                >
                  {role}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(244,244,240,0.55)' }}>
                  {description}
                </p>
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle, ${accent}15 0%, transparent 70%)`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ backgroundColor: '#0A0A0A' }}
      >
        {/* Background accent */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(224,24,90,0.08) 0%, transparent 70%)',
          }}
        />

        <div className="max-w-3xl mx-auto px-6 md:px-10 text-center relative">
          <p className="section-label mb-6">Ready to Build?</p>
          <h2
            className="font-display font-black leading-none mb-8"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              color: '#F4F4F0',
            }}
          >
            Let's Make Something
            <span
              className="block"
              style={{
                WebkitTextStroke: '2px #E0185A',
                color: 'transparent',
              }}
            >
              Unforgettable.
            </span>
          </h2>
          <p
            className="text-lg mb-10 max-w-lg mx-auto leading-relaxed"
            style={{ color: 'rgba(244,244,240,0.5)' }}
          >
            Bold brands. Memorable spaces. Web3-native creative — book a call and
            let's get into it.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://calendly.com/zikispecial"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Book a Call
            </a>
            <Link to="/contact" className="btn-outline" style={{ textDecoration: 'none' }}>
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
    </>
  )
}
