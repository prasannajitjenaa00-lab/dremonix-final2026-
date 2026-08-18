import { motion } from 'framer-motion';

export default function AnimatedText({ text, className }) {
  return (
    <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className={className}>
      {text}
    </motion.h1>
  );
}
