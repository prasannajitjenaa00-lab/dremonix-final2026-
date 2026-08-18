import { motion } from 'framer-motion';

export default function ShinyButton({ children }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="relative overflow-hidden rounded-full">
      {children}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent_20%,rgba(255,255,255,0.25)_50%,transparent_80%)]" />
    </motion.div>
  );
}
