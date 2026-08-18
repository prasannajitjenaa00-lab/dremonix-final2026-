import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'

export default function Modal({ project, onClose }) {
  useEffect(() => {
    if (project) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [project])

  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[1500] flex items-center justify-center p-5"
          style={{ background: 'rgba(0,2,15,0.88)', backdropFilter: 'blur(16px)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={e => { if (e.target === e.currentTarget) onClose() }}
        >
          <motion.div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl p-6 sm:p-11"
            style={{ background: 'rgba(3,12,35,0.97)', border: '1px solid rgba(0,203,214,0.18)' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-5 right-6 w-9 h-9 rounded-full flex items-center justify-center text-white/40 cursor-pointer transition-all hover:bg-white/12 hover:text-white"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', fontSize: 16 }}
            >✕</button>

            {/* Category */}
            <p className="text-[10px] tracking-[4px] uppercase mb-3" style={{ color: project.color }}>
              {project.category}
            </p>

            {/* Title */}
            <h2 className="font-sans text-[2.2rem] font-extrabold tracking-tight text-white mb-4 leading-tight">
              {project.name}
            </h2>

            {/* Screenshot placeholder */}
            <div
              className="w-full rounded-xl overflow-hidden mb-5 flex items-center justify-center"
              style={{ aspectRatio: '16/9', border: '1px solid rgba(255,255,255,0.08)', background: project.bgGrad }}
            >
              <div className="text-center z-10 relative">
                <div className="font-sans text-[1.6rem] font-bold tracking-tight mb-1" style={{ color: project.color }}>
                  {project.name}
                </div>
                <div className="text-[10px] tracking-[3px] uppercase text-white/30">{project.category}</div>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-white/55 leading-relaxed font-light mb-6">{project.desc}</p>

            {/* Techs */}
            <div className="flex flex-wrap gap-2 mb-8">
              {project.techs.map(t => (
                <span
                  key={t}
                  className="text-[11px] tracking-[1px] px-3 py-1 rounded-full"
                  style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${project.color}33`, color: project.color }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                className="text-[11px] tracking-[1.5px] uppercase px-6 py-3 rounded-full text-white border-none cursor-pointer transition-all hover:-translate-y-px"
                style={{ background: 'linear-gradient(135deg,#00cbd6,#0288d1)' }}
              >Live Demo ↗</button>
              <button
                className="text-[11px] tracking-[1.5px] uppercase px-6 py-3 rounded-full text-white/60 cursor-pointer transition-all hover:text-white hover:border-white/30"
                style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.15)' }}
              >GitHub →</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
