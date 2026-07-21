'use client';

import { motion, MotionValue, useTransform } from 'framer-motion';

export default function Overlay({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  // 0% -> "My Name. Creative Developer." (center)
  // 30% -> "I build digital experiences." (left)
  // 60% -> "Bridging design and engineering." (right)

  // Section 1: 0% - 20%
  const introOpacity = useTransform(scrollProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const introY = useTransform(scrollProgress, [0, 0.1, 0.2], [0, -20, -50]);
  const introScale = useTransform(scrollProgress, [0, 0.2], [1, 0.95]);

  // Section 2: 30% - 50%
  const middleOpacity = useTransform(scrollProgress, [0.25, 0.35, 0.45], [0, 1, 0]);
  const middleX = useTransform(scrollProgress, [0.25, 0.35, 0.45], [-50, 0, 50]);

  // Section 3: 60% - 80%
  const outroOpacity = useTransform(scrollProgress, [0.55, 0.65, 0.8], [0, 1, 0]);
  const outroX = useTransform(scrollProgress, [0.55, 0.65, 0.8], [50, 0, -50]);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-center px-6 md:px-24">
      {/* 0% Center */}
      <motion.div
        style={{ opacity: introOpacity, y: introY, scale: introScale }}
        className="absolute inset-0 flex items-center justify-center text-center"
      >
        <h1 className="text-4xl md:text-7xl font-bold tracking-tighter text-white drop-shadow-2xl">
          Abhishek<br />
          <span className="text-white/60 font-light">Full Stack Web Developer</span>
        </h1>
      </motion.div>

      {/* 30% Left */}
      <motion.div
        style={{ opacity: middleOpacity, x: middleX }}
        className="absolute inset-y-0 left-6 md:left-24 flex items-center"
      >
        <h2 className="text-3xl md:text-6xl font-medium tracking-tight text-white max-w-2xl drop-shadow-xl text-left">
          I build digital<br />
          <span className="text-white/80">experiences.</span>
        </h2>
      </motion.div>

      {/* 60% Right */}
      <motion.div
        style={{ opacity: outroOpacity, x: outroX }}
        className="absolute inset-y-0 right-6 md:right-24 flex items-center justify-end w-full pr-6 md:pr-24"
      >
        <h2 className="text-3xl md:text-6xl font-medium tracking-tight text-white max-w-2xl drop-shadow-xl text-right">
          Bridging<br />
          <span className="text-white/60">design</span> and<br />
          <span className="text-white/60">engineering.</span>
        </h2>
      </motion.div>
    </div>
  );
}
