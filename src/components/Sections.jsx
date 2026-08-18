import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from './SectionHeader.jsx'
import { services, team, testimonials, plans, projects } from '../data/index.js'

/* ── shared fade-up variant ── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
}

/* ── 3D Tilt Wrapper Component ── */
export function TiltCard({ children, className = '', style = {}, onClick, ...props }) {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2

    // Tilt calculation (max 12 degrees)
    const rotateX = -(y - centerY) / (rect.height / 12)
    const rotateY = (x - centerX) / (rect.width / 12)

    card.style.setProperty('--shine-x', `${(x / rect.width) * 100}%`)
    card.style.setProperty('--shine-y', `${(y / rect.height) * 100}%`)

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
  }

  const handleMouseLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  }

  return (
    <motion.div
      ref={cardRef}
      className={`tilt-card relative overflow-hidden ${className}`}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      {...props}
    >
      <div className="shine-layer" />
      <div className="tilt-card-inner h-full w-full">
        {children}
      </div>
    </motion.div>
  )
}


/* ══════════════════════════════
   PAGE HERO BANNER
══════════════════════════════ */
export function PageHeroBanner({ title, subtitle, eyebrow }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const containerRef = useRef(null)

  const handleMouseMove = (e) => {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = -(y - centerY) / (rect.height / 10)
    const rotateY = (x - centerX) / (rect.width / 10)
    setTilt({ x: rotateX, y: rotateY })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
  }

  const bgImage = "/space_earth_banner.png";
  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden flex items-center justify-center min-h-[420px] py-28 text-center"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(2, 9, 23, 0.45), rgba(4, 14, 38, 0.98)), url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderBottom: '1px solid rgba(255,255,255,0.06)'
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 50% 30%, rgba(0,203,214,0.1), transparent 70%)' }} />
      <div
        className="max-w-[1000px] mx-auto px-6 sm:px-10 relative z-10 w-full flex flex-col items-center transition-transform duration-300 ease-out"
        style={{
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: 'preserve-3d'
        }}
      >
        {eyebrow && (
          <motion.span
            className="text-[10px] tracking-[4px] uppercase font-semibold text-[#00cbd6] mb-6 block"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {eyebrow}
          </motion.span>
        )}
        <motion.h1
          className="font-sans text-[2.4rem] md:text-[4.2rem] font-extrabold tracking-tight leading-[1.1] text-white mb-6"
          style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 900 }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {title.includes("Into") ? (
            <>
              {title.split("Into")[0]} Into <br />
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#00cbd6] via-[#b3e5fc] to-[#81d4fa] filter drop-shadow-[0_0_20px_rgba(0,203,214,0.3)]">
                {title.split("Into")[1]}
              </span>
            </>
          ) : (
            title
          )}
        </motion.h1>
        {subtitle && (
          <motion.p
            className="text-sm md:text-[15px] font-light text-white/60 max-w-[720px] leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}

/* ══════════════════════════════
   ABOUT
══════════════════════════════ */
export function AboutSection() {
  return (
    <section id="about" className="py-28" style={{ background: 'var(--navy)' }}>
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left — stats grid with hover glow */}
          <TiltCard
            className="rounded-2xl flex items-center justify-center p-8"
            style={{
              background: 'linear-gradient(135deg, #030c22, #071533)',
              border: '1px solid rgba(0,203,214,0.18)',
              aspectRatio: '4/3',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3), 0 0 30px rgba(0,203,214,0.05)'
            }}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="grid grid-cols-2 gap-5 w-full">
              {[
                { icon: '🚀', num: '150+', lbl: 'Projects' },
                { icon: '🌍', num: '20+', lbl: 'Countries' },
                { icon: '⭐', num: '4.9', lbl: 'Rating' },
                { icon: '🏆', num: '12', lbl: 'Awards' }
              ].map((card) => (
                <div
                  key={card.lbl}
                  className="rounded-xl p-5 text-center cursor-default transition-all duration-300"
                  style={{
                    background: 'rgba(0,203,214,0.03)',
                    border: '1px solid rgba(0,203,214,0.12)'
                  }}
                >
                  <div className="text-3xl mb-2">{card.icon}</div>
                  <div className="font-sans text-[1.8rem] text-[#00cbd6] font-extrabold tracking-tight">{card.num}</div>
                  <div className="text-[10px] tracking-[2px] uppercase mt-1" style={{ color: 'rgba(255,255,255,0.45)' }}>{card.lbl}</div>
                </div>
              ))}
            </div>
          </TiltCard>

          {/* Right — customized list layout */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <SectionHeader eyebrow="Who We Are" title="Building the Future<br/><em class='text-stroke-cyan not-italic font-normal'>One Pixel at a Time</em>" />
            <p className="text-sm leading-relaxed font-light mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Dreamonix Solution is a full-spectrum digital agency founded in 2019. We partner with startups, SMEs, and enterprises to design and develop world-class digital products that drive real business results.
            </p>

            <div className="space-y-4">
              {[
                { icon: '💡', title: 'Innovation First', desc: 'We embrace emerging technologies and creative approaches.' },
                { icon: '🎯', title: 'Client-Centric', desc: 'Your success is our success — deeply invested in your outcomes.' },
                { icon: '💎', title: 'Quality Obsessed', desc: 'Every line of code, every pixel crafted with precision.' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 p-4 rounded-xl items-start transition-all duration-300 hover:bg-white/[0.02] border border-transparent hover:border-white/[0.04]"
                >
                  <div className="text-lg p-2 rounded-lg bg-[#00cbd6]/10 text-[#00cbd6] flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h5 className="font-medium text-white/90 text-sm mb-1">{item.title}</h5>
                    <p className="text-[13px] leading-relaxed text-white/50 font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Core Values / Philosophy */}
        <div className="mt-24 pt-16 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <div className="text-center mb-12">
            <h4 className="text-[#00cbd6] text-[10px] tracking-[3px] uppercase mb-3">Our Core Philosophy</h4>
            <h3 className="text-white font-sans text-[1.8rem] font-bold tracking-tight">The Principles That Guide Us</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '💡', title: 'Empowering Ideas', desc: 'We take raw product ideas and build them into high-performing digital systems that drive growth.' },
              { icon: '🛡️', title: 'Absolute Transparency', desc: 'Every build, ticket, staging link, and design screen is completely shared and open to feedback.' },
              { icon: '⚡', title: 'Uncompromising Quality', desc: 'No shortcuts. Clean code, tested APIs, and smooth UI/UX micro-interactions in every shipment.' }
            ].map((val, idx) => (
              <TiltCard
                key={val.title}
                className="rounded-2xl p-8 text-center"
                style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.04)' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className="text-4xl mb-4">{val.icon}</div>
                <h4 className="text-white font-sans text-[1.1rem] font-semibold tracking-tight mb-2">{val.title}</h4>
                <p className="text-[13px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{val.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>

        {/* Our Journey / Story */}
        <div className="mt-24 pt-16 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h4 className="text-[#00cbd6] text-[10px] tracking-[3px] uppercase mb-3">Our Journey</h4>
              <h3 className="text-white font-sans text-[1.8rem] font-bold tracking-tight mb-6">From a Creative Spark to a Digital Powerhouse</h3>
              <p className="text-sm leading-relaxed mb-4 font-light" style={{ color: 'rgba(255,255,255,0.5)' }}>
                Founded in 2019, Dreamonix began as a tight-knit collective of developers and UI strategists committed to pushing the boundaries of web experiences. What started in a shared workspace has grown into a world-class studio shipping software for startups and Fortune 500 brands alike.
              </p>
              <p className="text-sm leading-relaxed font-light" style={{ color: 'rgba(255,255,255,0.5)' }}>
                We believe that software should not only be highly functional but also beautiful, engaging, and satisfying to interact with. This fusion of engineering precision and artistic design is the heartbeat of our company.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { year: '2019', event: 'Dreamonix Studio established with 3 founding engineers.' },
                { year: '2021', event: 'Expanded capabilities into mobile app development & cloud architecture.' },
                { year: '2023', event: 'Delivered 50+ successful client projects globally and won local UX awards.' },
                { year: '2026', event: 'Pivoting into advanced AI automation systems and custom model integrations.' }
              ].map((milestone, idx) => (
                <TiltCard
                  key={idx}
                  className="p-4 rounded-xl flex gap-6 items-start"
                  style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.04)' }}
                >
                  <span className="font-sans text-[1.2rem] text-[#00cbd6] font-extrabold tracking-tight pt-1">{milestone.year}</span>
                  <div className="flex-1">
                    <p className="text-[13px] leading-relaxed font-light" style={{ color: 'rgba(255,255,255,0.55)' }}>{milestone.event}</p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   HERO BANNER
══════════════════════════════ */
export function HeroBannerSection() {
  const items = [
    'Web Development',
    'UI/UX Design',
    'Mobile Application',
    'AI Integrations',
    'Cloud Architecture',
    'Enterprise Software'
  ]
  const marqueeItems = [...items, ...items, ...items, ...items]
  return (
    <section className="py-8 overflow-hidden relative" style={{ background: 'rgba(2, 9, 20, 0.6)', borderTop: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
      <style>{`
        @keyframes infiniteMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-container {
          display: flex;
          width: max-content;
          animation: infiniteMarquee 30s linear infinite;
        }
      `}</style>
      <div className="marquee-container flex gap-16 items-center">
        {marqueeItems.map((item, idx) => (
          <div key={idx} className="flex items-center gap-6 whitespace-nowrap">
            <span className="text-[clamp(14px,1.5vw,22px)] font-sans uppercase tracking-[4px] font-bold text-white/20 hover:text-white/80 transition-colors duration-300">
              {item}
            </span>
            <span className="text-[#00cbd6] text-lg opacity-40">✦</span>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ══════════════════════════════
   WHY CHOOSE US
══════════════════════════════ */
export function WhyChooseUsSection() {
  const points = [
    { icon: '🎯', title: 'Precision Engineering', desc: 'Every line of code is handwritten for maximum load speeds, optimized queries, and solid compliance security.' },
    { icon: '🎨', title: 'Award-Winning UI/UX', desc: 'Bespoke designs and prototypes engineered to elevate user engagement and optimize conversion funnels.' },
    { icon: '⚡', title: 'AI & Automations', desc: 'Integrating custom models, automated scripts, and AI workflows to multiply operational output.' },
    { icon: '🔄', title: 'Agile Staging & QA', desc: 'Weekly reviews on dedicated staging environments alongside direct Slack communication channels.' },
    { icon: '📈', title: 'SEO & Performance Audits', desc: 'Strict performance audits ensuring zero bloat, fast load times, and Core Web Vitals scores near 100.' },
    { icon: '🛡️', title: '24/7 Priority Support', desc: 'Dedicated client success coordinators and developers ready to assist with updates and server hotfixes.' },
  ]
  return (
    <section id="why-choose-us" className="py-28" style={{ background: 'transparent', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <SectionHeader eyebrow="Our Strengths" title="Why Work With <em class='text-stroke-cyan not-italic font-normal'>Dreamonix</em>" sub="We combine top-tier software engineering with premium interface design to deliver digital products that scale." center />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {points.map((pt, i) => (
            <TiltCard
              key={pt.title}
              className="rounded-2xl p-8 flex flex-col gap-4 relative group"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: 'rgba(0,203,214,0.06)', border: '1px solid rgba(0,203,214,0.12)' }}>
                {pt.icon}
              </div>
              <div>
                <h4 className="text-white font-sans text-[1.1rem] font-semibold tracking-tight mb-2">{pt.title}</h4>
                <p className="text-[13px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{pt.desc}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   SERVICES
══════════════════════════════ */
export function ServicesSection() {
  return (
    <section id="services" className="py-28" style={{ background: 'transparent' }}>
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <SectionHeader eyebrow="What We Do" title="Services That <em class='text-stroke-cyan not-italic font-normal'>Drive Growth</em>" sub="From concept to deployment, we offer end-to-end digital services crafted to accelerate your business." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <TiltCard
              key={svc.title}
              className="rounded-2xl p-9 relative group cursor-default"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-400" style={{ background: svc.color }} />
              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-5" style={{ background: 'rgba(0,203,214,0.08)', border: '1px solid rgba(0,203,214,0.15)' }}>
                {svc.icon}
              </div>
              <h3 className="font-sans text-[1.3rem] font-semibold tracking-tight text-white mb-3">{svc.title}</h3>
              <p className="text-[13px] leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.5)' }}>{svc.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {svc.tags.map(tag => (
                  <span key={tag} className="text-[10px] tracking-[1px] px-2.5 py-1 rounded-full" style={{ background: 'rgba(0,203,214,0.06)', border: '1px solid rgba(0,203,214,0.12)', color: 'rgba(0,203,214,0.7)' }}>{tag}</span>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   PORTFOLIO
══════════════════════════════ */
export function PortfolioSection({ onProjectClick }) {
  const [filter, setFilter] = useState('all')
  const filtered = filter === 'all' ? projects : projects.filter(p => p.catFilter === filter)

  return (
    <section id="portfolio" className="py-28" style={{ background: 'var(--navy)' }}>
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <SectionHeader eyebrow="Our Work" title="Projects We're <em class='text-stroke-cyan not-italic font-normal'>Proud Of</em>" sub="A curated selection of digital products delivered to clients across industries and geographies." />

        {/* Filters */}
        <div className="flex gap-3 flex-wrap mb-10">
          {['all', 'web', 'mobile', 'enterprise'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="text-[11px] tracking-[1.5px] uppercase px-5 py-2 rounded-full cursor-pointer transition-all duration-250"
              style={filter === f
                ? { background: '#00cbd6', color: '#fff', border: '1px solid #00cbd6' }
                : { background: 'transparent', color: 'rgba(255,255,255,0.55)', border: '1px solid rgba(255,255,255,0.12)' }}
            >{f}</button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <TiltCard
              key={p.id}
              className="rounded-2xl cursor-pointer"
              style={{ background: '#050f28', border: '1px solid rgba(255,255,255,0.07)' }}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              onClick={() => onProjectClick(p)}
            >
              <div className="flex items-center justify-center text-5xl relative" style={{ aspectRatio: '16/9', background: p.bgGrad }}>
                {p.emoji}
                <span className="absolute bottom-3 left-3 text-[10px] tracking-[2px] uppercase px-2.5 py-1 rounded-full" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', color: p.color }}>
                  {p.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-sans text-[1.15rem] font-semibold tracking-tight text-white mb-1.5">{p.name}</h3>
                <p className="text-[12px] leading-relaxed mb-3" style={{ color: 'rgba(255,255,255,0.5)' }}>{p.desc.slice(0, 90)}…</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.techs.slice(0, 4).map(t => (
                    <span key={t} className="text-[10px] px-2 py-1 rounded-full" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }}>{t}</span>
                  ))}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   TEAM
══════════════════════════════ */
export function TeamSection() {
  const [activeDept, setActiveDept] = useState('Leadership')

  const depts = ['Leadership', 'Marketing', 'Finance', 'Developer', 'Intern']
  const filteredTeam = team.filter(m => m.department === activeDept)

  return (
    <section id="team" className="py-28" style={{ background: 'transparent' }}>
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <div className="text-center mb-12">
          <h4 className="text-[#00cbd6] text-[10px] tracking-[3px] uppercase mb-3">Meet Our Team</h4>
          <h3 className="text-white font-sans text-[2.2rem] md:text-[3.2rem] font-bold tracking-tight mb-4">
            Meet the Minds Behind the <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#00cbd6] via-[#b3e5fc] to-[#81d4fa] filter drop-shadow-[0_0_20px_rgba(0,203,214,0.35)]">Innovation</span>
          </h3>
          <p className="text-sm leading-relaxed text-white/50 max-w-[650px] mx-auto font-light">
            Our diverse team of experts brings together decades of experience and a passion for excellence.
          </p>
        </div>

        {/* Tab filters matching the screenshot */}
        <div className="flex justify-center gap-3 flex-wrap mb-16">
          {depts.map(dept => {
            const isActive = activeDept === dept
            return (
              <button
                key={dept}
                onClick={() => setActiveDept(dept)}
                className="text-xs md:text-[13px] tracking-[1.5px] font-medium px-6 py-2.5 rounded-full cursor-pointer transition-all duration-300"
                style={isActive ? {
                  background: 'linear-gradient(135deg, #1e63ff, #0a4bf5)',
                  color: '#ffffff',
                  border: '1px solid #1e63ff',
                  boxShadow: '0 4px 15px rgba(30, 99, 255, 0.4)'
                } : {
                  background: 'transparent',
                  color: '#00cbd6',
                  border: '1px solid rgba(0, 203, 214, 0.25)'
                }}
              >
                {dept}
              </button>
            )
          })}
        </div>

        {/* Filtered Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {filteredTeam.map((member, i) => (
              <TiltCard
                key={member.name}
                className="rounded-2xl p-8 text-center"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  boxShadow: '0 15px 35px rgba(0,0,0,0.2)'
                }}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
              >
                <div
                  className="w-36 h-36 rounded-full flex items-center justify-center font-sans text-4xl font-bold mx-auto mb-5 relative overflow-hidden"
                  style={{
                    background: `${member.color}15`,
                    color: member.color,
                    border: `2px solid ${member.color}35`,
                    boxShadow: `0 0 20px ${member.color}08`
                  }}
                >
                  {member.image ? (
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  ) : (
                    member.initials
                  )}
                </div>
                <div className="font-sans text-[1.2rem] font-semibold tracking-tight text-white mb-1.5">{member.name}</div>
                <div className="text-[10px] tracking-[2px] uppercase mb-4 font-semibold" style={{ color: member.color }}>{member.role}</div>
                <p className="text-[13px] leading-relaxed font-light" style={{ color: 'rgba(255,255,255,0.48)' }}>{member.bio}</p>
              </TiltCard>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   MAINTENANCE PLANS
══════════════════════════════ */
export function MaintenanceSection() {
  return (
    <section id="maintenance" className="py-28" style={{ background: 'var(--navy)' }}>
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <SectionHeader eyebrow="Support & Retainer" title="Maintenance <em class='text-stroke-cyan not-italic font-normal'>Plans</em>" sub="Keep your digital products healthy, secure, and continuously improving with our transparent packages." center />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <TiltCard
              key={plan.name}
              className={`rounded-2xl p-10 relative ${plan.featured ? 'plan-featured -translate-y-2' : ''}`}
              style={{ border: plan.featured ? '1px solid rgba(0,203,214,0.3)' : '1px solid rgba(255,255,255,0.08)', background: plan.featured ? 'linear-gradient(160deg,rgba(0,203,214,0.08),rgba(2,136,209,0.05))' : 'rgba(255,255,255,0.03)' }}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] tracking-[2px] uppercase px-4 py-1.5 rounded-full text-white whitespace-nowrap" style={{ background: 'linear-gradient(135deg,#00cbd6,#0288d1)' }}>
                  Most Popular
                </div>
              )}
              <p className="text-[11px] tracking-[3px] uppercase mb-3" style={{ color: '#00cbd6' }}>{plan.name}</p>
              <div className="font-sans text-[3rem] font-extrabold tracking-tight text-white mb-1">{plan.price}<span className="text-base font-sans font-normal" style={{ color: 'rgba(255,255,255,0.45)' }}>/mo</span></div>
              <p className="text-[12px] mb-7" style={{ color: 'rgba(255,255,255,0.4)' }}>{plan.period}</p>
              <ul className="list-none mb-8 space-y-2">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-3 text-[13px] leading-snug py-2 border-b" style={{ color: 'rgba(255,255,255,0.6)', borderColor: 'rgba(255,255,255,0.05)' }}>
                    <span className="text-[#00cbd6] text-[8px] mt-1 flex-shrink-0">✦</span>{f}
                  </li>
                ))}
              </ul>
              <button
                className="w-full py-3.5 rounded-full cursor-pointer text-[12px] tracking-[1.5px] uppercase font-medium transition-all duration-300"
                style={plan.btnStyle === 'primary'
                  ? { background: 'linear-gradient(135deg,#00cbd6,#0288d1)', color: '#fff', border: 'none' }
                  : { background: 'transparent', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.2)' }}
                onClick={() => window.dreamonixNavigate?.('contact')}
              >
                {plan.btnText}
              </button>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   TESTIMONIALS
══════════════════════════════ */
export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-28" style={{ background: 'transparent' }}>
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <SectionHeader eyebrow="Client Love" title="What Our Clients <em class='text-stroke-cyan not-italic font-normal'>Say</em>" sub="Don't take our word for it — here's what the people we've worked with have to say." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TiltCard
              key={t.name}
              className="rounded-2xl p-8"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="text-[#ffd54f] text-[13px] tracking-[2px] mb-4">{'★'.repeat(t.stars)}</div>
              <p className="font-sans text-[1.05rem] font-medium leading-relaxed mb-6 italic" style={{ color: 'rgba(255,255,255,0.75)' }}>{t.text}</p>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0" style={{ background: `${t.color}18`, color: t.color, border: `1px solid ${t.color}30` }}>{t.initials}</div>
                <div>
                  <div className="text-[13px] font-medium text-white">{t.name}</div>
                  <div className="text-[11px] tracking-[1px]" style={{ color: 'rgba(255,255,255,0.4)' }}>{t.role}</div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   CONTACT
══════════════════════════════ */
export function ContactSection() {
  const [sent, setSent] = useState(false)

  const handleSubmit = e => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  const inputStyle = {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 10, padding: '13px 16px',
    fontFamily: "'Space Grotesk',sans-serif", fontSize: 13,
    color: '#fff', outline: 'none', width: '100%',
  }

  return (
    <section id="contact" className="py-28" style={{ background: 'var(--navy)' }}>
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <SectionHeader eyebrow="Let's Talk" title="Start Your <em class='text-stroke-cyan not-italic font-normal'>Project</em>" />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-20 items-start">
          {/* Info */}
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <h3 className="font-sans text-[1.5rem] font-bold tracking-tight text-white mb-4">We'd love to hear about your idea</h3>
            <p className="text-sm leading-relaxed font-light mb-8" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Whether you have a detailed brief or just a rough concept, reach out and let's explore how Dreamonix can help you build something extraordinary.
            </p>
            <div className="flex flex-col gap-5">
              {[
                ['📧', 'Email', 'dreamonixsolution@gmail.com'],
                ['📞', 'Phone', '+91 76818 21377'],
                ['📍', 'Location', 'Bhubaneswar, Odisha, India'],
                ['🕐', 'Working Hours', 'Mon – Sat: 9 AM – 7 PM IST'],
              ].map(([icon, label, val]) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-base flex-shrink-0" style={{ background: 'rgba(0,203,214,0.08)', border: '1px solid rgba(0,203,214,0.15)' }}>{icon}</div>
                  <div>
                    <div className="text-[10px] tracking-[2px] uppercase mb-0.5" style={{ color: '#00cbd6' }}>{label}</div>
                    <div className="text-[13px]" style={{ color: 'rgba(255,255,255,0.65)' }}>{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <TiltCard
            className="p-8 rounded-2xl"
            style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
            initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}
          >
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'rgba(255,255,255,0.45)' }}>Full Name</label><input type="text" placeholder="John Doe" style={inputStyle} required /></div>
                <div><label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'rgba(255,255,255,0.45)' }}>Email</label><input type="email" placeholder="john@company.com" style={inputStyle} required /></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'rgba(255,255,255,0.45)' }}>Phone / Mobile No</label><input type="tel" placeholder="+91 98765 43210" style={inputStyle} required /></div>
                <div><label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'rgba(255,255,255,0.45)' }}>Organization Name</label><input type="text" placeholder="Your Company Ltd" style={inputStyle} required /></div>
              </div>
              <div>
                <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'rgba(255,255,255,0.45)' }}>Service</label>
                <select style={{ ...inputStyle, cursor: 'pointer' }} required>
                  <option value="" style={{ background: '#0a121e', color: '#fff' }}>Select a service...</option>
                  {['Web Development', 'Mobile Application', 'Enterprise Software', 'UI/UX Design', 'Cloud & DevOps', 'AI Integration', 'Maintenance Plan'].map(s => <option key={s} value={s} style={{ background: '#0a121e', color: '#fff' }}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'rgba(255,255,255,0.45)' }}>Project Description</label>
                <textarea rows={5} placeholder="Tell us about your project, timeline, and goals..." style={{ ...inputStyle, resize: 'vertical' }} />
              </div>
              <button
                type="submit"
                className="self-start text-[12px] tracking-[1.5px] uppercase px-9 py-4 rounded-full text-white border-none cursor-pointer transition-all duration-300 hover:-translate-y-0.5"
                style={sent ? { background: 'linear-gradient(135deg,#26a69a,#00796b)' } : { background: 'linear-gradient(135deg,#00cbd6,#0288d1)' }}
              >
                {sent ? 'Sent! We\'ll be in touch ✓' : 'Send Message →'}
              </button>
            </form>
          </TiltCard>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   FOOTER
══════════════════════════════ */
/* ══════════════════════════════
   GALLERY
══════════════════════════════ */
export function GallerySection() {
  const images = [
    { src: '/design_process_mockup.png', title: 'Creative Wireframing', desc: 'Crafting premium UI/UX design systems' },
    { src: '/team_collaboration_space.png', title: 'Collaboration Hub', desc: 'Where design and code merge seamlessly' },
    { src: '/ai_development_workspace.png', title: 'AI Engineering Lab', desc: 'Developing state of the art custom models' },
    { src: '/studio_dev_setup.png', title: 'Developer Workstations', desc: 'Dual displays and neon-lit mechanical controls' },
    { src: '/studio_brainstorm.png', title: 'UI/UX Sketch Lab', desc: 'Refining pixel vectors and mobile user flows' },
    { src: '/studio_collab_space.png', title: 'Advanced Cloud Server Lab', desc: 'Managing robust infrastructure and database schemas' }
  ]
  return (
    <section id="gallery" className="py-28" style={{ background: 'transparent' }}>
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <SectionHeader eyebrow="Visual Showcase" title="Inside our <em class='text-stroke-cyan not-italic font-normal'>Creative Studio</em>" sub="A visual journey behind the scenes of our design process and development lab." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <TiltCard
              key={img.title}
              className="rounded-2xl overflow-hidden relative group cursor-pointer"
              style={{ border: '1px solid rgba(255,255,255,0.07)', aspectRatio: '4/3', background: '#051233' }}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <img src={img.src} alt={img.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h4 className="text-white font-sans text-[1.1rem] font-semibold tracking-tight mb-1">{img.title}</h4>
                <p className="text-[11px] text-white/70">{img.desc}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   INTERNSHIP
══════════════════════════════ */
export function InternshipSection() {
  const [applied, setApplied] = useState(false)
  const roles = [
    { title: 'Frontend Developer', tags: ['React', 'Next.js', 'Framer Motion'] },
    { title: 'UI/UX Design Intern', tags: ['Figma', 'Prototyping', 'Design Systems'] },
    { title: 'Backend / DevOps Intern', tags: ['Node.js', 'FastAPI', 'AWS / Docker'] },
  ]

  const features = [
    { icon: '💼', title: 'Real-World Experience', desc: 'Work on production-grade systems alongside senior developers.' },
    { icon: '🤝', title: '1-on-1 Mentorship', desc: 'Get personal guidance, code reviews, and career coaching.' },
    { icon: '💸', title: 'Paid Internship', desc: 'Receive a competitive monthly stipend plus project-based incentives.' },
    { icon: '🎓', title: 'PPO Opportunities', desc: 'Outstanding interns receive direct pre-placement job offers.' },
  ]

  const inputStyle = {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 10, padding: '13px 16px',
    fontFamily: "'Space Grotesk',sans-serif", fontSize: 13,
    color: '#fff', outline: 'none', width: '100%',
  }

  const handleApply = (e) => {
    e.preventDefault()
    setApplied(true)
    setTimeout(() => setApplied(false), 4000)
  }

  return (
    <section id="internship" className="py-28" style={{ background: 'var(--navy)' }}>
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <SectionHeader eyebrow="Join the Innovation" title="Nurturing Next-Gen <em class='text-stroke-cyan not-italic font-normal'>Talent</em>" sub="Launch your career with our hands-on mentorship program. We work on real-world projects that impact millions." center />

        {/* Roles */}
        <div className="mb-16">
          <h4 className="text-[12px] tracking-[3px] uppercase text-white/50 text-center mb-8">Available Roles</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[900px] mx-auto">
            {roles.map((r, i) => (
              <TiltCard
                key={r.title}
                className="rounded-2xl p-6 relative text-center"
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
                initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <h5 className="text-white font-sans text-[1rem] font-semibold tracking-tight mb-4">{r.title}</h5>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {r.tags.map(t => (
                    <span key={t} className="text-[9px] px-2.5 py-1 rounded-full" style={{ background: 'rgba(0,203,214,0.05)', border: '1px solid rgba(0,203,214,0.12)', color: 'rgba(0,203,214,0.7)' }}>{t}</span>
                  ))}
                </div>
              </TiltCard>
            ))}
          </div>
        </div>

        {/* Benefits/Features */}
        <div className="mb-16">
          <h4 className="text-[12px] tracking-[3px] uppercase text-white/50 text-center mb-8">Internship Benefits</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <TiltCard
                key={f.title}
                className="rounded-2xl p-8 relative"
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
                initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="text-3xl mb-4">{f.icon}</div>
                <h5 className="text-white font-sans text-[1.1rem] font-semibold tracking-tight mb-2">{f.title}</h5>
                <p className="text-[12px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{f.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>

        {/* Internship Form Card */}
        <div className="max-w-[750px] mx-auto mt-20">
          <TiltCard
            className="p-8 rounded-2xl relative"
            style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="font-sans text-[1.4rem] font-bold tracking-tight text-white mb-6 text-center">Internship Application Form</h4>
            {applied ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="text-5xl mb-4">🎉</div>
                <h5 className="text-white text-[1.2rem] font-semibold mb-2">Application Submitted!</h5>
                <p className="text-sm text-white/50">Thank you for applying. We will review your profile and get in touch with you shortly.</p>
              </motion.div>
            ) : (
              <form className="flex flex-col gap-4" onSubmit={handleApply}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'rgba(255,255,255,0.45)' }}>Full Name</label>
                    <input type="text" placeholder="John Doe" style={inputStyle} required />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'rgba(255,255,255,0.45)' }}>Email</label>
                    <input type="email" placeholder="john@example.com" style={inputStyle} required />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'rgba(255,255,255,0.45)' }}>Phone Number</label>
                    <input type="tel" placeholder="+91 98765 43210" style={inputStyle} required />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'rgba(255,255,255,0.45)' }}>Preferred Role</label>
                    <select style={{ ...inputStyle, cursor: 'pointer' }} required>
                      <option value="" style={{ background: '#0a121e', color: '#fff' }}>Select a role...</option>
                      {roles.map(r => (
                        <option key={r.title} value={r.title} style={{ background: '#0a121e', color: '#fff' }}>{r.title}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'rgba(255,255,255,0.45)' }}>College / University</label>
                    <input type="text" placeholder="Institution Name" style={inputStyle} required />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'rgba(255,255,255,0.45)' }}>Graduation Year</label>
                    <input type="number" placeholder="2026" min="2024" max="2030" style={inputStyle} required />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'rgba(255,255,255,0.45)' }}>Resume / Portfolio Link</label>
                  <input type="url" placeholder="https://github.com/johndoe or GDrive link" style={inputStyle} required />
                </div>

                <div>
                  <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'rgba(255,255,255,0.45)' }}>Why do you want to join Dreamonix?</label>
                  <textarea rows={4} placeholder="Briefly describe your skill set and interest in this role..." style={{ ...inputStyle, resize: 'vertical' }} required />
                </div>

                <button
                  type="submit"
                  className="w-full text-[12px] tracking-[1.5px] uppercase py-4 rounded-full text-white border-none cursor-pointer transition-all duration-300 hover:-translate-y-0.5"
                  style={{ background: 'linear-gradient(135deg,#00cbd6,#0288d1)' }}
                >
                  Submit Application
                </button>
              </form>
            )}
          </TiltCard>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   AWARDS
══════════════════════════════ */
export function AwardsSection() {
  const awardsList = [
    { year: '2026', title: 'Web Excellence Award', org: 'Best Agency Design' },
    { year: '2025', title: 'Top App Developers', org: 'Clutch Global Awards' },
    { year: '2024', title: 'Most Innovative UI', org: 'CSS Design Awards' },
  ]
  return (
    <section id="awards" className="py-28" style={{ background: 'transparent' }}>
      <div className="max-w-[900px] mx-auto px-6 sm:px-10">
        <SectionHeader eyebrow="Accolades" title="Accredited for <em class='text-stroke-cyan not-italic font-normal'>Excellence</em>" sub="Recognition of our commitment to design precision, technical innovation, and product success." center />
        <div className="space-y-4">
          {awardsList.map((aw, i) => (
            <TiltCard
              key={aw.title}
              className="flex justify-between items-center p-6 rounded-2xl"
              style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div>
                <span className="text-[#00cbd6] text-[10px] tracking-[2px] uppercase block mb-1">{aw.org}</span>
                <h4 className="text-white font-sans text-[1.2rem] font-semibold tracking-tight">{aw.title}</h4>
              </div>
              <div className="text-[1.3rem] font-sans text-white/40 font-bold tracking-tight">{aw.year}</div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   PROCESS / TIMELINE
══════════════════════════════ */
export function ProcessSection() {
  const steps = [
    { num: '01', title: 'Discovery & Strategy', desc: 'Deep-dive workshops to define the product roadmap, competitive research, and success KPIs.' },
    { num: '02', title: 'High-Fidelity Design', desc: 'Crafting interactive prototypes, sleek UI layouts, and customizable component design systems.' },
    { num: '03', title: 'Agile Engineering', desc: 'Developing with clean code, modern frameworks, robust security standards, and daily CI/CD.' },
    { num: '04', title: 'Launch & Growth', desc: 'Comprehensive QA testing, server deployment, SEO optimization, and ongoing maintenance support.' },
  ]
  return (
    <section id="process" className="py-28" style={{ background: 'var(--navy)' }}>
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <SectionHeader eyebrow="Methodology" title="Our Proven <em class='text-stroke-cyan not-italic font-normal'>Development Process</em>" sub="How we transform initial brainstorming concepts into production-grade digital systems." center />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((st, i) => (
            <TiltCard
              key={st.title}
              className="relative rounded-2xl p-8"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="text-[2.2rem] font-sans text-[#00cbd6] font-extrabold leading-none mb-4 opacity-50 group-hover:opacity-100 transition-opacity">{st.num}</div>
              <h4 className="text-white font-sans text-[1.2rem] font-semibold tracking-tight mb-3">{st.title}</h4>
              <p className="text-[12px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{st.desc}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   TECH STACK
══════════════════════════════ */
export function TechStackSection() {
  const techs = [
    { category: 'Frontend', items: ['React.js', 'Next.js', 'TailwindCSS', 'Framer Motion'] },
    { category: 'Backend & Databases', items: ['Node.js', 'FastAPI', 'PostgreSQL', 'Redis'] },
    { category: 'DevOps & Cloud', items: ['AWS Services', 'Docker Containers', 'Vercel / Netlify', 'GitHub CI/CD'] },
  ]
  return (
    <section id="tech-stack" className="py-28" style={{ background: 'transparent' }}>
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <SectionHeader eyebrow="Capabilities" title="Our Modern <em class='text-stroke-cyan not-italic font-normal'>Technology Stack</em>" sub="We select high-performance tools engineered to deliver speed, reliability, and modular growth." center />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {techs.map((cat, i) => (
            <TiltCard
              key={cat.category}
              className="rounded-2xl p-8"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <h4 className="text-[#00cbd6] text-[10px] tracking-[2px] uppercase mb-6">{cat.category}</h4>
              <div className="flex flex-wrap gap-2.5">
                {cat.items.map(tech => (
                  <span
                    key={tech}
                    className="text-[12px] px-4 py-2 rounded-xl text-white/80"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   FAQ
══════════════════════════════ */
export function FAQSection() {
  const [openIdx, setOpenIdx] = useState(null)
  const faqs = [
    { q: 'How long does a typical project take?', a: 'Most custom digital products take between 6 to 12 weeks from strategy workshops to live server deployment.' },
    { q: 'Do you offer ongoing post-launch support?', a: 'Yes! We provide tailored monthly maintenance packages covering hosting optimization, security patches, backups, and feature iterations.' },
    { q: 'Can you work with our existing development team?', a: 'Absolutely. We regularly embed ourselves within existing development and design departments to accelerate features.' },
    { q: 'What is your billing and payment structure?', a: 'We operate on milestone-based billing, typically split into Discovery, Design, Development, and Launch phases.' },
  ]
  return (
    <section id="faq" className="py-28" style={{ background: 'var(--navy)' }}>
      <div className="max-w-[800px] mx-auto px-6 sm:px-10">
        <SectionHeader eyebrow="Common Questions" title="Frequently Asked <em class='text-stroke-cyan not-italic font-normal'>Questions</em>" sub="Clear answers to help you understand our engineering process and contract terms." center />
        <div className="space-y-4 mt-10">
          {faqs.map((f, idx) => {
            const isOpen = openIdx === idx
            return (
              <TiltCard
                key={f.q}
                className="rounded-2xl cursor-pointer"
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
              >
                <div className="flex justify-between items-center p-6 select-none">
                  <h4 className="text-white font-sans text-[1rem] md:text-[1.1rem] font-semibold tracking-tight pr-4">{f.q}</h4>
                  <span className="text-[#00cbd6] text-[1.2rem] transition-transform duration-300" style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0)' }}>+</span>
                </div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-6 pt-2 text-[13px] leading-relaxed text-white/50 border-t border-white/5">
                        {f.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </TiltCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   FOOTER
══════════════════════════════ */
export function Footer() {
  return (
    <footer className="pt-16 pb-8" style={{ background: '#000', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-16 mb-12">
          <div>
            <a href="#hero" className="flex items-center gap-2 font-sans text-[1.4rem] font-extrabold tracking-tight text-white no-underline mb-4" onClick={e => { e.preventDefault(); window.dreamonixNavigate?.('hero') }}>
              {/* <span className="dot-pulse w-2 h-2 rounded-full" style={{ background: '#00cbd6', boxShadow: '0 0 12px #00cbd6' }} /> */}
              <img src="/logo.png" alt="Dreamonix" className="loader-pulse mb-8 w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 object-contain" />
            </a>
            <p className="text-[13px] leading-relaxed font-light" style={{ color: 'rgba(255,255,255,0.4)', maxWidth: 280 }}>
              We are a digital product studio transforming ideas into powerful software solutions. Building the future, one pixel at a time.
            </p>
          </div>
          {[
            {
              title: 'Services',
              links: [
                { label: 'Web Development', id: 'services' },
                { label: 'Mobile Apps', id: 'services' },
                { label: 'Enterprise Software', id: 'services' },
                { label: 'UI/UX Design', id: 'services' },
                { label: 'AI Integration', id: 'services' },
                { label: 'Cloud & DevOps', id: 'services' },
              ]
            },
            {
              title: 'Company',
              links: [
                { label: 'About Us', id: 'about' },
                { label: 'Portfolio', id: 'portfolio' },
                { label: 'Our Team', id: 'team' },
                { label: 'Testimonials', id: 'testimonials' },
                { label: 'Gallery', id: 'gallery' },
                { label: 'Internship', id: 'internship' },
                { label: 'Awards', id: 'awards' },
                { label: 'Contact', id: 'contact' },
              ]
            },
            {
              title: 'Connect',
              links: [
                { label: 'LinkedIn', url: '#' },
                { label: 'Twitter / X', url: '#' },
                { label: 'GitHub', url: '#' },
                { label: 'Dribbble', url: '#' },
                { label: 'Behance', url: '#' },
                { label: 'Instagram', url: '#' },
              ]
            },
          ].map(col => (
            <div key={col.title}>
              <h4 className="text-[10px] tracking-[3px] uppercase mb-5" style={{ color: '#00cbd6' }}>{col.title}</h4>
              <ul className="list-none flex flex-col gap-2.5">
                {col.links.map(l => (
                  <li key={l.label}>
                    {col.title === 'Connect' ? (
                      <a href={l.url} className="text-[13px] no-underline transition-colors hover:text-white" style={{ color: 'rgba(255,255,255,0.45)' }}>
                        {l.label}
                      </a>
                    ) : (
                      <a
                        href={`#${l.id}`}
                        onClick={e => { e.preventDefault(); window.dreamonixNavigate?.(l.id) }}
                        className="text-[13px] no-underline transition-colors hover:text-white"
                        style={{ color: 'rgba(255,255,255,0.45)' }}
                      >
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.25)' }}>© 2025 Dreamonix Solution. All rights reserved.</p>
          <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.25)' }}>Crafted with ❤️ in <span style={{ color: '#00cbd6' }}>Bhubaneswar, India</span></p>
        </div>
      </div>
    </footer>
  )
}

