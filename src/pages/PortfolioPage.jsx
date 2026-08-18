import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaStar, FaBullhorn, FaChartLine, FaSearchDollar, FaShareAlt, FaEnvelopeOpenText, FaMobileAlt } from 'react-icons/fa';
import { PageHeroBanner } from '../components/Sections.jsx'
import ScrollRevealSection from '../components/reactbits/ScrollRevealSection.jsx';
import AnimatedGridBackground from '../components/reactbits/AnimatedGridBackground.jsx';
import MagicBento from '../components/reactbits/MagicBento.jsx';
import VideoSection from '../components/reactbits/VideoSection.jsx';
import HeroSection from '../components/reactbits/HeroSection.jsx';
import {categoryDefinitions} from "../components/reactbits/index.js"
const testimonials = [
  {
    name: 'Mina Alvarez',
    role: 'Founder, Northstar Studio',
    quote: 'The experience feels premium and effortless. It brings together hospitality, careers, and culture in one polished platform.',
  },
  {
    name: 'Daniel Brooks',
    role: 'Marketing Lead, Harbor & Oak',
    quote: 'The interactions are beautiful and the listing quality is exceptional. It has instantly elevated our brand presence.',
  },
];

const dmServices = [
  { icon: FaSearchDollar, title: 'SEO & Search Visibility', desc: 'Rank higher on Google with data-driven keyword strategy, technical audits, and authority link building.', color: 'from-cyan-500 to-blue-500' },
  { icon: FaShareAlt, title: 'Social Media Marketing', desc: 'Build an engaged audience across Instagram, LinkedIn & Facebook with targeted creative campaigns.', color: 'from-fuchsia-500 to-pink-500' },
  { icon: FaChartLine, title: 'Performance Analytics', desc: 'Real-time dashboards and ROI tracking so every marketing rupee is accounted for and optimised.', color: 'from-emerald-500 to-teal-500' },
  { icon: FaEnvelopeOpenText, title: 'Email & CRM Campaigns', desc: 'Personalised email journeys that convert leads into loyal customers with A/B tested copy.', color: 'from-amber-500 to-orange-500' },
  { icon: FaBullhorn, title: 'Paid Advertising (PPC)', desc: 'Google Ads, Meta Ads and programmatic campaigns managed for maximum reach and lowest CPA.', color: 'from-violet-500 to-indigo-500' },
  { icon: FaMobileAlt, title: 'Content & Brand Strategy', desc: 'Compelling storytelling, video reels, and brand-voice development that sets you apart.', color: 'from-rose-500 to-red-500' },
];

const dmImages = [
  { src: 'https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=800&q=80', alt: 'Analytics dashboard', caption: 'Data-Driven Campaigns' },
  { src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80', alt: 'Digital marketing team', caption: 'Creative Strategy' },
  { src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80', alt: 'SEO metrics on laptop', caption: 'SEO & Growth' },
  { src: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=800&q=80', alt: 'Content creation', caption: 'Brand Storytelling' },
];
export default function PortfolioPage({ onProjectClick }) {
  return (
    <>
    <br />
    <br />
    
      {/* <PageHeroBanner
        eyebrow="Selected Work"
        title="Crafting Projects Into Digital Masterpieces"
        subtitle="A curation of premium web apps, high-end mobile architectures, and creative interfaces."
      /> */}
      {/* <PortfolioSection onProjectClick={onProjectClick} />
      <TestimonialsSection /> */}
      <div className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(217,70,239,0.16),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.14),_transparent_20%)] text-slate-100">
      <AnimatedGridBackground />
      <main className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <HeroSection />

        {/* ── Explore Categories ── */}
        <ScrollRevealSection className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">Explore Categories</p>
              <h2 className="mt-2 text-3xl font-semibold text-white">Curated by interest and lifestyle</h2>
            </div>
          </div>
          <div className="mt-8">
            <MagicBento categories={categoryDefinitions} />
          </div>
        </ScrollRevealSection>

        {/* ── Digital Marketing ── */}
        <ScrollRevealSection className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur overflow-hidden">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-fuchsia-400">Digital Marketing</p>
              <h2 className="mt-2 text-3xl font-semibold text-white">Grow your brand in the digital age</h2>
              <p className="mt-3 max-w-2xl text-slate-400">
                We help businesses across every category amplify their online presence — from SEO and paid ads to social media management and content creation.
              </p>
            </div>
            <span className="rounded-full border border-fuchsia-400/30 bg-fuchsia-400/10 px-4 py-2 text-sm text-fuchsia-300">Full-Service Agency</span>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dmImages.map((img, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} whileHover={{ scale: 1.03 }} className="group relative overflow-hidden rounded-2xl">
                <img src={img.src} alt={img.alt} className="h-52 w-full object-cover object-center transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <span className="absolute bottom-3 left-3 text-sm font-semibold text-white drop-shadow">{img.caption}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dmServices.map((svc, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }} whileHover={{ y: -4 }} className="flex gap-4 rounded-2xl border border-white/10 bg-slate-950/60 p-5 backdrop-blur">
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${svc.color} text-white shadow-lg`}>
                  <svc.icon size={18} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{svc.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{svc.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[{ value: '3×', label: 'Avg. ROI increase' }, { value: '500+', label: 'Campaigns delivered' }, { value: '98%', label: 'Client retention' }, { value: '24/7', label: 'Campaign monitoring' }].map((stat, i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-slate-950/50 p-5 text-center">
                <p className="text-3xl font-bold text-fuchsia-400">{stat.value}</p>
                <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-fuchsia-400/20 bg-fuchsia-500/10 px-6 py-5">
            <div>
              <p className="font-semibold text-white">Ready to scale your digital presence?</p>
              <p className="text-sm text-slate-400">Get a free strategy consultation with our marketing team.</p>
            </div>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 px-6 py-3 font-semibold text-white shadow-lg shadow-fuchsia-500/20 transition hover:opacity-90">
              Get in Touch <FaArrowRight size={12} />
            </Link>
          </div>
        </ScrollRevealSection>

        {/* ── Video Section ── */}
        <ScrollRevealSection>
          <VideoSection />
        </ScrollRevealSection>

        {/* ── Testimonials ── */}
        <ScrollRevealSection className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur">
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">Testimonials</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Loved by founders, teams, and curious explorers</h2>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {testimonials.map((t) => (
              <motion.div key={t.name} whileHover={{ y: -6 }} className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-6">
                <div className="flex items-center gap-1 text-amber-300">
                  {Array.from({ length: 5 }).map((_, i) => <FaStar key={i} />)}
                </div>
                <p className="mt-6 text-lg leading-8 text-slate-300">"{t.quote}"</p>
                <div className="mt-6">
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-sm text-slate-400">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollRevealSection>
      </main>
    </div>
    </>
  )
}
