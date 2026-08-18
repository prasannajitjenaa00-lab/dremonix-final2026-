import { motion } from 'framer-motion'

export default function SectionHeader({ eyebrow, title, sub, center = false }) {
  return (
    <motion.div
      className={center ? 'text-center mb-16' : 'mb-16'}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <p
        className="flex items-center gap-3 text-[10px] tracking-[5px] uppercase mb-4"
        style={{ color: '#00cbd6', justifyContent: center ? 'center' : 'flex-start' }}
      >
        <span className="inline-block w-5 h-px bg-[#00cbd6]" />
        {eyebrow}
      </p>
      <h2
        className="font-sans text-[clamp(2.2rem,4.5vw,3.2rem)] font-extrabold tracking-tight leading-[1.05] text-white mb-4"
        style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 900 }}
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {sub && (
        <p className="text-[15px] font-light leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)', maxWidth: 600 }}>
          {sub}
        </p>
      )}
    </motion.div>
  )
}
