import { Link } from 'react-router-dom'

function RoleCard({ icon, role, accent, description, skills }) {
  return (
    <div
      className="p-8 relative overflow-hidden group transition-all duration-300"
      style={{
        backgroundColor: '#111111',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = accent + '60'
        e.currentTarget.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {/* Top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ backgroundColor: accent }}
      />

      <div className="text-4xl mb-5">{icon}</div>

      <h3
        className="font-display font-black text-2xl mb-4"
        style={{ color: accent }}
      >
        {role}
      </h3>

      <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(244,244,240,0.6)' }}>
        {description}
      </p>

      <div className="flex flex-wrap gap-2">
        {skills.map(skill => (
          <span
            key={skill}
            className="text-xs font-display font-bold uppercase tracking-widest px-3 py-1"
            style={{
              color: accent,
              backgroundColor: accent + '15',
              border: `1px solid ${accent}30`,
            }}
          >
            {skill}
          </span>
        ))}
      </div>

      {/* BG glow */}
      <div
        className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle, ${accent}15 0%, transparent 70%)`,
        }}
      />
    </div>
  )
}

function SpaceHighlight({ title, description, type, accent }) {
  return (
    <div
      className="flex items-start gap-4 p-5 transition-all duration-200"
      style={{
        backgroundColor: '#111111',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div
        className="shrink-0 w-1 self-stretch rounded-full"
        style={{ backgroundColor: accent }}
      />
      <div>
        <span
          className="text-xs font-display font-bold uppercase tracking-widest"
          style={{ color: accent }}
        >
          {type}
        </span>
        <h4
          className="font-display font-bold text-base mt-1"
          style={{ color: '#F4F4F0' }}
        >
          {title}
        </h4>
        <p className="text-sm mt-1" style={{ color: 'rgba(244,244,240,0.45)' }}>
          {description}
        </p>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <>
      {/* ── PAGE HEADER ── */}
      <section
        className="pt-36 pb-20 relative overflow-hidden"
        style={{ backgroundColor: '#0A0A0A' }}
      >
        {/* Grid background */}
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
          className="absolute top-0 right-1/4 w-96 h-96 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(0,200,212,0.1) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <p className="section-label mb-6">About Zikispecial</p>
          <h1
            className="font-display font-black leading-none"
            style={{
              fontSize: 'clamp(3rem, 9vw, 8rem)',
              color: '#F4F4F0',
              letterSpacing: '-0.03em',
            }}
          >
            THE
            <span
              className="block md:inline"
              style={{
                WebkitTextStroke: '2px #00C8D4',
                color: 'transparent',
                marginLeft: '0.2em',
              }}
            >
              CREATIVE
            </span>
          </h1>
          <p
            className="mt-6 text-xl max-w-xl leading-relaxed"
            style={{ color: 'rgba(244,244,240,0.6)' }}
          >
            Bold by design. Web3 by choice. Making brands that live on-chain
            and in the crowd.
          </p>
        </div>
      </section>

      {/* ── STORY ── */}
      <section
        className="py-20"
        style={{
          backgroundColor: '#0A0A0A',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Profile Photo */}
            <div className="relative">
              <div
                className="aspect-square w-full max-w-md relative overflow-hidden"
                style={{
                  backgroundColor: '#111111',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                {/* Corner accents */}
                <div
                  className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4"
                  style={{ borderColor: '#E0185A' }}
                />
                <div
                  className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4"
                  style={{ borderColor: '#00C8D4' }}
                />

                {/* Placeholder */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div
                    className="w-32 h-32 rounded-full mb-4"
                    style={{ background: 'linear-gradient(135deg, #E0185A22, #00C8D422)' }}
                  />
                  <p
                    className="text-xs font-display uppercase tracking-widest text-center px-8"
                    style={{ color: 'rgba(244,244,240,0.25)' }}
                  >
                    Profile photo to be added
                  </p>
                </div>

                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 30%, rgba(224,24,90,0.06) 0%, transparent 60%)',
                  }}
                />
              </div>

              {/* Name label */}
              <div
                className="absolute -bottom-5 right-0 px-6 py-3 font-display font-black text-lg uppercase tracking-widest"
                style={{ backgroundColor: '#E0185A', color: '#F4F4F0' }}
              >
                Zikispecial
              </div>
            </div>

            {/* Story text */}
            <div className="pt-4">
              <p className="section-label mb-6">The Story</p>

              <div className="space-y-5 text-base leading-relaxed" style={{ color: 'rgba(244,244,240,0.65)' }}>
                <p>
                  I'm <span style={{ color: '#F4F4F0', fontWeight: 600 }}>Zikispecial</span> — a Brand & Graphic
                  Designer, Space Host, and Ambassador who operates at the intersection of
                  design, Web3 Gaming, and the NFT ecosystem.
                </p>
                <p>
                  Design has always been my language. I started building brand identities
                  before Web3 was a thing — then the space called, and I answered. Now
                  I craft visual systems for communities and projects that live on-chain:
                  token brands, NFT collection art direction, DAO identity, and the
                  full-spectrum visual language that makes a Web3 project recognisable.
                </p>
                <p>
                  Beyond design, I host Twitter/X Spaces — bringing together builders,
                  collectors, and communities in the Web3 Gaming and NFT world. As an
                  Ambassador, I represent brands I believe in with real authenticity,
                  not just clout.
                </p>
                <p>
                  My work isn't corporate. It doesn't play safe. It's loud, opinionated,
                  and designed to be felt — because that's the only way to stand out in
                  a space that moves fast and rewards boldness.
                </p>
              </div>

              <div
                className="mt-8 p-6 border-l-4"
                style={{
                  borderLeftColor: '#E0185A',
                  backgroundColor: '#111111',
                }}
              >
                <p
                  className="font-display font-bold text-lg italic"
                  style={{ color: '#F4F4F0' }}
                >
                  "I design brands that live on-chain and in the crowd."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ROLE CARDS ── */}
      <section
        className="py-20"
        style={{ backgroundColor: '#111111', borderTop: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <p className="section-label text-center mb-4">What I Bring</p>
          <h2
            className="font-display font-black text-center mb-14"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              color: '#F4F4F0',
            }}
          >
            Three Roles.{' '}
            <span style={{ color: '#00C8D4' }}>One Vision.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <RoleCard
              icon="🎨"
              role="Brand & Graphic Designer"
              accent="#E0185A"
              description="I build visual identities for Web3 projects from the ground up — logo systems, colour palettes, typography, brand guidelines, NFT art direction, and everything in between. If your project needs to look like it means business, that's the brief."
              skills={['Brand Identity', 'NFT Design', 'Art Direction', 'Visual Systems', 'Token Branding']}
            />
            <RoleCard
              icon="🎙️"
              role="Space Host"
              accent="#00C8D4"
              description="I host and moderate Twitter/X Spaces that bring the Web3 Gaming and NFT community together — drops, governance calls, alpha sessions, AMAs. I know how to run a room and keep energy high."
              skills={['Twitter Spaces', 'NFT Drops', 'AMAs', 'Community Events', 'DAO Calls']}
            />
            <RoleCard
              icon="⚡"
              role="Ambassador"
              accent="#D4FF00"
              description="I represent Web3 Gaming and NFT brands with real community presence. Not just posting — actively engaging, educating, and driving adoption. I only work with projects I genuinely believe in."
              skills={['Community Growth', 'Brand Advocacy', 'Web3 Gaming', 'NFT Ecosystem', 'Content']}
            />
          </div>
        </div>
      </section>

      {/* ── SPACES HIGHLIGHTS ── */}
      <section
        className="py-20"
        style={{ backgroundColor: '#0A0A0A', borderTop: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="section-label mb-6">Space Hosting</p>
              <h2
                className="font-display font-black leading-tight mb-8"
                style={{
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  color: '#F4F4F0',
                }}
              >
                Running the Room in{' '}
                <span style={{ color: '#00C8D4' }}>Web3.</span>
              </h2>
              <p
                className="text-base leading-relaxed mb-8"
                style={{ color: 'rgba(244,244,240,0.55)' }}
              >
                From NFT drop watch parties to DAO governance calls, I've hosted
                spaces that bring real community value. High energy. On point.
                Always engaging.
              </p>
              <div
                className="inline-flex items-center gap-3 px-6 py-3 font-display font-bold text-sm uppercase tracking-widest"
                style={{
                  border: '1px solid rgba(0,200,212,0.4)',
                  color: '#00C8D4',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: '#00C8D4', animation: 'pulse 2s infinite' }}
                />
                30+ Spaces Hosted
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {[
                {
                  title: 'NFT Drop Alpha Space',
                  description: 'Live coverage and commentary for major NFT collection launches',
                  type: 'NFT · Live Event',
                  accent: '#E0185A',
                },
                {
                  title: 'Web3 Gaming Sessions',
                  description: 'Weekly gaming ecosystem discussions — play-to-earn, GameFi, and beyond',
                  type: 'Gaming · Community',
                  accent: '#00C8D4',
                },
                {
                  title: 'DAO Governance Calls',
                  description: 'Moderating governance votes and community alignment sessions',
                  type: 'DAO · Governance',
                  accent: '#D4FF00',
                },
                {
                  title: 'Creator AMAs',
                  description: 'Hosting founder and creator ask-me-anything sessions',
                  type: 'AMA · Founders',
                  accent: '#E0185A',
                },
              ].map(highlight => (
                <SpaceHighlight key={highlight.title} {...highlight} />
              ))}

              <p
                className="text-xs mt-3"
                style={{ color: 'rgba(244,244,240,0.25)' }}
              >
                ✦ Space recordings and visuals being compiled — full gallery coming soon
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ backgroundColor: '#111111', borderTop: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(224,24,90,0.06) 0%, transparent 70%)',
          }}
        />
        <div className="max-w-3xl mx-auto px-6 md:px-10 text-center relative">
          <h2
            className="font-display font-black leading-tight mb-6"
            style={{
              fontSize: 'clamp(2rem, 5vw, 4rem)',
              color: '#F4F4F0',
            }}
          >
            Want to work together?
          </h2>
          <p
            className="text-lg mb-10"
            style={{ color: 'rgba(244,244,240,0.5)' }}
          >
            Let's build something that makes noise. Book a call and let's get into it.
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
              See All Links
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
