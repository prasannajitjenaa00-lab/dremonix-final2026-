import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FaArrowRight, FaRocket, FaChartBar,
  FaUsers, FaCheckCircle, FaGoogle, FaHashtag,
} from 'react-icons/fa';
import AnimatedText from './AnimatedText.jsx';
import BlurRevealText from './BlurRevealText.jsx';
import FloatingElements from './FloatingElements.jsx';
import SpotlightEffect from './SpotlightEffect.jsx';
import AnimatedCounter from './AnimatedCounter.jsx';
import ShinyButton from './ShinyButton.jsx';
import MagneticButton from './MagneticButton.jsx';
import ParticleBackground from './ParticleBackground.jsx';
import TreeAnimation from './TreeAnimation.jsx';

/* ─── Floating stat badge ─── */
const FloatCard = ({ icon: Icon, value, label, color, delay, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.7, y: 10 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ duration: 0.55, delay, type: 'spring', stiffness: 180 }}
    className={`absolute z-20 flex items-center gap-2 rounded-2xl border border-white/15 bg-slate-900/90 px-3 py-2 shadow-xl backdrop-blur-md ${className}`}
  >
    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-white`}>
      <Icon size={13} />
    </div>
    <div>
      <p className="text-xs font-bold leading-none text-white">{value}</p>
      <p className="mt-0.5 text-[10px] leading-none text-slate-400">{label}</p>
    </div>
  </motion.div>
);

/* ─── Service pill ─── */
const Pill = ({ label, delay }) => (
  <motion.span
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
    className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-400/25 bg-fuchsia-400/10 px-3 py-1 text-xs font-medium text-fuchsia-300"
  >
    <FaCheckCircle size={9} />
    {label}
  </motion.span>
);

const dmServices = [
  'SEO & Search Ads',
  'Social Media Growth',
  'Performance Analytics',
  'Brand Strategy',
  'Email Campaigns',
  'Content Creation',
];

/* ─── All 4 images are 100% digital-marketing themed from Unsplash ─── */
const collageImages = [
  {
    // Top-left tall — person working on marketing dashboard
    src: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=800&q=80',
    alt: 'Digital marketing dashboard',
    label: '📊 Campaign Analytics',
    span: 'row-span-2',
    height: '100%',
  },
  {
    // Top-right — social media / phone / engagement
    src: 'https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=600&q=80',
    alt: 'Social media marketing',
    label: '📱 Social Media',
    span: '',
    height: '48%',
  },
  {
    // Middle-right — SEO / growth chart
    src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    alt: 'SEO growth chart',
    label: '📈 SEO & PPC',
    span: '',
    height: '48%',
  },
  {
    // Bottom-full — team / content creation
    src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    alt: 'Digital marketing team',
    label: '🎯 Content & Strategy',
    span: 'col-span-2',
    height: '160px',
  },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/70 px-4 py-14 shadow-2xl shadow-fuchsia-950/20 sm:px-6 lg:px-10 lg:py-20">

      {/* ── background layers ── */}
      <ParticleBackground />
      <SpotlightEffect />
      <FloatingElements />

      {/* 🌳 THREE ANIMATED TREES on the right background */}
      <TreeAnimation />

      <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">

        {/* ════════ LEFT: text ════════ */}
        <div className="max-w-2xl">

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-400/10 px-4 py-2 text-sm text-fuchsia-200"
          >
            <FaRocket size={12} />
            Full-Service Digital Marketing Agency
          </motion.div>

          <AnimatedText
            text="Amplify Your Brand. Dominate Digital."
            className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
          />

          <BlurRevealText
            text="We craft data-driven marketing strategies that skyrocket your visibility, attract quality leads, and convert them into loyal customers — across every digital channel."
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300"
          />

          <div className="mt-6 flex flex-wrap gap-2">
            {dmServices.map((s, i) => (
              <Pill key={s} label={s} delay={0.3 + i * 0.07} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <MagneticButton>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-6 py-3 font-semibold text-white shadow-lg shadow-fuchsia-500/20"
              >
                Start Growing Now <FaArrowRight />
              </Link>
            </MagneticButton>
            <ShinyButton>
              <Link
                to="/about"
                className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-6 py-3 font-semibold text-slate-100 backdrop-blur"
              >
                Our Services
              </Link>
            </ShinyButton>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <AnimatedCounter value={500} label="Campaigns delivered" />
            <AnimatedCounter value={98}  label="Client retention %" />
            <AnimatedCounter value={3}   label="Avg. ROI multiplier" />
          </div>
        </div>

        {/* ════════ RIGHT: DM photo collage ════════ */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="relative hidden lg:block"
        >
          {/* Outer glow frame */}
          <div className="relative z-10 rounded-[1.75rem] border border-white/10 bg-white/5 p-3 backdrop-blur-sm">

            {/* 2-col CSS grid for the collage */}
            <div
              className="grid gap-2"
              style={{
                gridTemplateColumns: '1fr 1fr',
                gridTemplateRows: 'auto auto auto',
              }}
            >
              {/* ── Image 1: tall left (rows 1–2) — marketing dashboard ── */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.25 }}
                className="relative overflow-hidden rounded-[1rem] border border-white/10 group"
                style={{ gridRow: 'span 2', height: '324px' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=800&q=80"
                  alt="Digital marketing dashboard"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-semibold text-fuchsia-300 backdrop-blur">
                  📊 Campaign Analytics
                </span>
              </motion.div>

              {/* ── Image 2: top-right — social media phones ── */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="relative overflow-hidden rounded-[1rem] border border-white/10 group"
                style={{ height: '157px' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=600&q=80"
                  alt="Social media marketing"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-3 text-[11px] font-semibold text-white drop-shadow">
                  📱 Social Media
                </span>
              </motion.div>

              {/* ── Image 3: mid-right — SEO / growth chart ── */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.55 }}
                className="relative overflow-hidden rounded-[1rem] border border-white/10 group"
                style={{ height: '157px' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80"
                  alt="SEO and growth analytics"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-3 text-[11px] font-semibold text-white drop-shadow">
                  📈 SEO & PPC
                </span>
              </motion.div>

              {/* ── Image 4: full-width bottom — marketing team ── */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.7 }}
                className="relative overflow-hidden rounded-[1rem] border border-white/10 group"
                style={{ gridColumn: 'span 2', height: '148px' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80"
                  alt="Digital marketing strategy team"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-3 text-[11px] font-semibold text-white drop-shadow">
                  🎯 Content & Brand Strategy
                </span>
              </motion.div>
            </div>
          </div>

          {/* ── Floating stat badges ── */}
          <FloatCard
            icon={FaChartBar}
            value="3× ROI"
            label="Average return"
            color="from-fuchsia-500 to-pink-500"
            delay={1.0}
            className="-top-5 -left-8"
          />
          <FloatCard
            icon={FaGoogle}
            value="Top 3"
            label="Google ranking"
            color="from-cyan-500 to-blue-500"
            delay={1.15}
            className="top-20 -right-8"
          />
          <FloatCard
            icon={FaUsers}
            value="12K+"
            label="Leads generated"
            color="from-emerald-500 to-teal-500"
            delay={1.28}
            className="-bottom-5 left-6"
          />
          <FloatCard
            icon={FaHashtag}
            value="98%"
            label="Engagement rate"
            color="from-amber-500 to-orange-500"
            delay={1.4}
            className="bottom-32 -right-8"
          />

          {/* Glow aura */}
          <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-fuchsia-600/25 via-transparent to-cyan-600/25 blur-2xl" />
        </motion.div>

      </div>
    </section>
  );
}
