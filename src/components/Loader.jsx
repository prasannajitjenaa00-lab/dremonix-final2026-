import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const MESSAGES = [
  'Initializing digital ecosystem...',
  'Growing root network...',
  'Channeling energy flows...',
  'Extending branches...',
  'Blooming digital flowers...',
  'Attaching project nodes...',
  'Launching Dreamonix...',
]

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [msgIndex, setMsgIndex] = useState(0)
  const [visible, setVisible] = useState(true)
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        const next = p + 1.5
        const mi = Math.floor(next / 100 * MESSAGES.length)
        setMsgIndex(Math.min(mi, MESSAGES.length - 1))
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setVisible(false)
            setTimeout(onComplete, 700)
          }, 400)
        }
        return Math.min(next, 100)
      })
    }, 30)
    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[2000] flex flex-col items-center justify-center"
          style={{ background: '#000010' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Logo: prefer user's PNG, fallback to inline SVG when PNG fails */}
          {!imgFailed ? (
            <img
              src="/logo.png"
              alt="Dreamonix"
              className="loader-pulse mb-8 w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 object-contain"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <svg className="loader-pulse mb-8" width="72" height="72" viewBox="0 0 72 72">
              <defs>
                <radialGradient id="seedGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#00cbd6" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#0288d1" stopOpacity="0" />
                </radialGradient>
                <filter id="seedGlow">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>
              <circle cx="36" cy="36" r="32" fill="url(#seedGrad)" opacity="0.4" />
              <circle cx="36" cy="36" r="18" fill="none" stroke="rgba(0,203,214,0.2)" strokeWidth="1" />
              <line x1="36" y1="58" x2="36" y2="22" stroke="#00cbd6" strokeWidth="2.5" strokeLinecap="round" filter="url(#seedGlow)" />
              <line x1="36" y1="38" x2="22" y2="28" stroke="#00cbd6" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="36" y1="32" x2="50" y2="22" stroke="#00cbd6" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="36" y1="28" x2="24" y2="18" stroke="#00cbd6" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="22" cy="28" r="5" fill="#ab47bc" opacity="0.9" filter="url(#seedGlow)" />
              <circle cx="50" cy="22" r="5" fill="#ffd54f" opacity="0.9" filter="url(#seedGlow)" />
              <circle cx="24" cy="18" r="4" fill="#00cbd6" opacity="0.9" filter="url(#seedGlow)" />
              <circle cx="36" cy="22" r="4" fill="#66bb6a" opacity="0.9" filter="url(#seedGlow)" />
              <defs>
                <radialGradient id="seedGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#00cbd6" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#0288d1" stopOpacity="0" />
                </radialGradient>
                <filter id="seedGlow">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>
              <circle cx="36" cy="36" r="32" fill="url(#seedGrad)" opacity="0.4" />
              <circle cx="36" cy="36" r="18" fill="none" stroke="rgba(0,203,214,0.2)" strokeWidth="1" />
              <line x1="36" y1="58" x2="36" y2="22" stroke="#00cbd6" strokeWidth="2.5" strokeLinecap="round" filter="url(#seedGlow)" />
              <line x1="36" y1="38" x2="22" y2="28" stroke="#00cbd6" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="36" y1="32" x2="50" y2="22" stroke="#00cbd6" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="36" y1="28" x2="24" y2="18" stroke="#00cbd6" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="22" cy="28" r="5" fill="#ab47bc" opacity="0.9" filter="url(#seedGlow)" />
              <circle cx="50" cy="22" r="5" fill="#ffd54f" opacity="0.9" filter="url(#seedGlow)" />
              <circle cx="24" cy="18" r="4" fill="#00cbd6" opacity="0.9" filter="url(#seedGlow)" />
              <circle cx="36" cy="22" r="4" fill="#66bb6a" opacity="0.9" filter="url(#seedGlow)" />
            </svg>
          )}

          <p className="font-sans text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#00cbd6] via-[#66bb6a] via-[#ffd54f] to-[#ef5350] mb-1">Dreamonix</p>
          <p className="text-[10px] tracking-[5px] uppercase text-white/60 border-b border-[#00cbd6]/40 pb-1 mb-10 font-semibold">Solution</p>

          {/* Bar */}
          <div className="w-56 h-px bg-white/8 rounded overflow-hidden mb-4">
            <div
              className="h-full loader-bar-fill rounded"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Message */}
          <AnimatePresence mode="wait">
            <motion.p
              key={msgIndex}
              className="text-[10px] tracking-[3px] uppercase text-white/30"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
            >
              {MESSAGES[msgIndex]}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
