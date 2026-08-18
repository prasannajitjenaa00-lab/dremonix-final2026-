import { motion } from 'framer-motion';

export default function BlurRevealText({ text, className }) {
  return (
    <motion.p
      initial={{ filter: 'blur(12px)', opacity: 0, y: 16 }}
      animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.15 }}
      className={className}
    >
      {text}
    </motion.p>
  );
}
