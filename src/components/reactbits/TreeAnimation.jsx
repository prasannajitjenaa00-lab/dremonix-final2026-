import { motion } from 'framer-motion';

/* ─────────────────────────────────────────
   Animated SVG Tree  – purely decorative
   Three sizes / colours, shown on the right
   background of the Hero section on mount.
───────────────────────────────────────── */

const trunkVariants = {
  hidden: { scaleY: 0, originY: 1 },
  visible: (delay) => ({
    scaleY: 1,
    transition: { duration: 0.7, delay, ease: 'easeOut' },
  }),
};

const branchVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (delay) => ({
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.6, delay, ease: 'easeOut' },
  }),
};

const leafVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: (delay) => ({
    scale: 1,
    opacity: 1,
    transition: { duration: 0.45, delay, ease: 'backOut' },
  }),
};

const floatVariants = {
  float: (i) => ({
    y: [0, -8, 0],
    rotate: [0, i % 2 === 0 ? 3 : -3, 0],
    transition: { duration: 4 + i * 0.7, repeat: Infinity, ease: 'easeInOut' },
  }),
};

/* Single SVG tree component */
function Tree({ x, y, scale = 1, colorTrunk, colorLeaf, colorGlow, baseDelay = 0, index = 0 }) {
  return (
    <motion.g
      transform={`translate(${x}, ${y}) scale(${scale})`}
      initial="hidden"
      animate="visible"
      custom={baseDelay}
      variants={{
        hidden: {},
        visible: {},
      }}
    >
      {/* Glow halo behind tree */}
      <motion.ellipse
        cx="0" cy="0" rx="38" ry="16"
        fill={colorGlow}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.5, 0.3] }}
        transition={{ duration: 1.2, delay: baseDelay + 0.5 }}
        style={{ filter: 'blur(8px)' }}
      />

      {/* Trunk */}
      <motion.rect
        x="-5" y="-60" width="10" height="60"
        rx="4"
        fill={colorTrunk}
        variants={trunkVariants}
        custom={baseDelay}
        style={{ transformOrigin: '0px 0px' }}
      />

      {/* Root spread */}
      <motion.path
        d="M-5,0 Q-20,8 -30,4 M5,0 Q20,8 30,4"
        stroke={colorTrunk}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        variants={branchVariants}
        custom={baseDelay + 0.55}
      />

      {/* Floating canopy group */}
      <motion.g
        custom={index}
        variants={floatVariants}
        animate="float"
        style={{ transformOrigin: '0px -60px' }}
      >
        {/* Main canopy */}
        <motion.ellipse
          cx="0" cy="-100" rx="42" ry="38"
          fill={colorLeaf}
          variants={leafVariants}
          custom={baseDelay + 0.5}
          style={{ filter: `drop-shadow(0 0 12px ${colorGlow})` }}
        />
        {/* Left sub-clump */}
        <motion.ellipse
          cx="-34" cy="-88" rx="26" ry="24"
          fill={colorLeaf}
          variants={leafVariants}
          custom={baseDelay + 0.62}
        />
        {/* Right sub-clump */}
        <motion.ellipse
          cx="34" cy="-88" rx="26" ry="24"
          fill={colorLeaf}
          variants={leafVariants}
          custom={baseDelay + 0.74}
        />
        {/* Top peak */}
        <motion.ellipse
          cx="0" cy="-130" rx="22" ry="20"
          fill={colorLeaf}
          variants={leafVariants}
          custom={baseDelay + 0.85}
        />

        {/* Sparkle dots on canopy */}
        {[[-18,-108],[14,-118],[-8,-95],[22,-100],[0,-140]].map(([cx,cy], i) => (
          <motion.circle
            key={i}
            cx={cx} cy={cy} r="3"
            fill="white"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 0.8, 0], scale: [0, 1.2, 0] }}
            transition={{
              duration: 2.5,
              delay: baseDelay + 1.2 + i * 0.3,
              repeat: Infinity,
              repeatDelay: 1.5 + i * 0.4,
            }}
          />
        ))}
      </motion.g>

      {/* Branches */}
      <motion.path
        d="M0,-40 Q-28,-55 -40,-45"
        stroke={colorTrunk}
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        variants={branchVariants}
        custom={baseDelay + 0.4}
      />
      <motion.path
        d="M0,-30 Q28,-48 38,-38"
        stroke={colorTrunk}
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        variants={branchVariants}
        custom={baseDelay + 0.48}
      />
      <motion.path
        d="M0,-55 Q-18,-64 -24,-60"
        stroke={colorTrunk}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        variants={branchVariants}
        custom={baseDelay + 0.52}
      />
    </motion.g>
  );
}

/* Falling leaf particle */
function FallingLeaf({ x, color, delay }) {
  return (
    <motion.ellipse
      cx={x} cy={-10}
      rx="5" ry="3"
      fill={color}
      initial={{ opacity: 0, y: 0, rotate: 0, x: 0 }}
      animate={{
        opacity: [0, 0.9, 0],
        y: [0, 180],
        rotate: [0, 360],
        x: [0, 30, -20, 10],
      }}
      transition={{
        duration: 3.5,
        delay,
        repeat: Infinity,
        repeatDelay: 4 + Math.random() * 3,
        ease: 'easeIn',
      }}
    />
  );
}

/* Three trees exported as one overlay */
export default function TreeAnimation() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        viewBox="0 0 520 400"
        preserveAspectRatio="xMaxYMax meet"
        className="absolute bottom-0 right-0 h-full w-[55%] opacity-30"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ── Tree 1 — tallest, centre-right, cyan/teal ── */}
        <Tree
          x={310} y={390}
          scale={1.25}
          colorTrunk="#0e7490"
          colorLeaf="rgba(6,182,212,0.55)"
          colorGlow="rgba(6,182,212,0.4)"
          baseDelay={0.2}
          index={0}
        />

        {/* ── Tree 2 — medium, far right, fuchsia/purple ── */}
        <Tree
          x={460} y={390}
          scale={0.9}
          colorTrunk="#7c3aed"
          colorLeaf="rgba(168,85,247,0.50)"
          colorGlow="rgba(168,85,247,0.35)"
          baseDelay={0.55}
          index={1}
        />

        {/* ── Tree 3 — small, left of group, emerald ── */}
        <Tree
          x={185} y={390}
          scale={0.72}
          colorTrunk="#065f46"
          colorLeaf="rgba(16,185,129,0.48)"
          colorGlow="rgba(16,185,129,0.3)"
          baseDelay={0.85}
          index={2}
        />

        {/* Falling leaves from each tree */}
        <FallingLeaf x={310} color="rgba(6,182,212,0.7)"   delay={1.8} />
        <FallingLeaf x={295} color="rgba(6,182,212,0.5)"   delay={3.2} />
        <FallingLeaf x={460} color="rgba(168,85,247,0.7)"  delay={2.4} />
        <FallingLeaf x={472} color="rgba(168,85,247,0.5)"  delay={4.1} />
        <FallingLeaf x={185} color="rgba(16,185,129,0.7)"  delay={2.0} />
        <FallingLeaf x={172} color="rgba(16,185,129,0.5)"  delay={3.7} />

        {/* Ground shadow line */}
        <motion.ellipse
          cx={310} cy={392} rx={200} ry={6}
          fill="rgba(0,0,0,0.25)"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.1 }}
          style={{ transformOrigin: '310px 392px' }}
        />
      </svg>
    </div>
  );
}
