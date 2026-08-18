import { motion } from 'framer-motion';

export default function FloatingElements() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {[0, 1, 2, 3].map((item) => (
        <motion.div
          key={item}
          className="absolute h-20 w-20 rounded-full border border-white/10 bg-gradient-to-br from-fuchsia-500/20 to-cyan-400/20 blur-2xl"
          animate={{ y: [0, -14, 0], x: [0, 12, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6 + item, repeat: Infinity, ease: 'easeInOut' }}
          style={{ top: `${15 + item * 14}%`, left: `${15 + item * 16}%` }}
        />
      ))}
    </div>
  );
}
