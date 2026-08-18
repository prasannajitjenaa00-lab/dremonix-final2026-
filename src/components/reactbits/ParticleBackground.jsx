import { motion } from 'framer-motion';

const dots = Array.from({ length: 28 });

export default function ParticleBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((_, index) => (
        <motion.span
          key={index}
          className="absolute h-2 w-2 rounded-full bg-cyan-300/40"
          animate={{
            y: [0, -20, 0],
            x: [0, 20, 0],
            opacity: [0.4, 0.9, 0.4],
          }}
          transition={{ duration: 8 + index % 4, repeat: Infinity, delay: index * 0.1 }}
          style={{ top: `${8 + index * 3}%`, left: `${5 + index * 3}%` }}
        />
      ))}
    </div>
  );
}
