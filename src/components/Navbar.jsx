import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Internship', to: '/internship' },
  { label: 'Awards', to: '/awards' },
  { label: 'Contact', to: '/contact' },
  { label: 'Services', to: '/services' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (to) => (to === '/' ? location.pathname === '/' : location.pathname.startsWith(to))

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[1000] h-16 flex items-center justify-between px-6 sm:px-10 border-b transition-all duration-400"
        style={{
          background: scrolled ? 'rgba(2,12,32,0.96)' : 'rgba(2,12,32,0.75)',
          backdropFilter: 'blur(18px)',
          borderColor: 'rgba(0,203,214,0.08)',
        }}
      >
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3 font-sans text-[1.2rem] font-extrabold tracking-tight text-white no-underline ml-2 sm:ml-4"
        >
          <img
            src="/logo.png"
            alt="Dreamonix Solution"
            className="w-[46px] h-[46px] sm:w-[52px] sm:h-[52px] md:w-[56px] md:h-[56px] object-contain rounded-md animate-pulse"
            onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = '/logo.svg' }}
          />
          <span className="hidden sm:flex flex-col items-center leading-none gap-0.5">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00cbd6] via-[#66bb6a] via-[#ffd54f] to-[#ef5350]">Dreamonix</span>
            <span className="text-[9px] tracking-[3px] uppercase text-white/60 border-b border-[#00cbd6]/40 pb-0.5 font-semibold pl-[3px]">Solution</span>
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-8 list-none">
          {NAV_LINKS.map(link => (
            <li key={link.to}>
              <Link
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={`nav-link text-[11px] tracking-[2px] uppercase no-underline transition-colors duration-250 ${
                  isActive(link.to) ? 'text-[#00cbd6] active' : 'text-white/55 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          to="/contact"
          className="hidden lg:block text-[11px] tracking-[1.5px] uppercase px-5 py-2 rounded-full text-white border-none cursor-pointer transition-all duration-300 hover:-translate-y-px"
          style={{ background: 'linear-gradient(135deg,#00cbd6,#0288d1)' }}
          onClick={() => setMenuOpen(false)}
        >
          Get a Quote
        </Link>

        <button
          className={`lg:hidden flex flex-col gap-[5px] cursor-pointer p-1 bg-transparent border-none ${menuOpen ? 'hamburger-open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Menu"
        >
          <span className="block w-6 h-px bg-white/70 transition-all duration-300 origin-center" />
          <span className="block w-6 h-px bg-white/70 transition-all duration-300" />
          <span className="block w-6 h-px bg-white/70 transition-all duration-300 origin-center" />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed top-16 left-0 right-0 z-[999] border-b"
            style={{ background: 'rgba(2,12,32,0.98)', backdropFilter: 'blur(20px)', borderColor: 'rgba(0,203,214,0.1)' }}
            initial={{ y: '-110%' }}
            animate={{ y: 0 }}
            exit={{ y: '-110%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <ul className="list-none flex flex-col px-8">
              {NAV_LINKS.map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => { setMenuOpen(false) }}
                    className="block py-4 text-[13px] tracking-[2px] uppercase text-white/60 no-underline border-b hover:text-[#00cbd6] transition-colors"
                    style={{ borderColor: 'rgba(255,255,255,0.05)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
