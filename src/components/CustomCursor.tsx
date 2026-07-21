'use client';

import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const [mounted, setMounted] = useState(false);

  const innerX = useMotionValue(-100);
  const innerY = useMotionValue(-100);

  const cursorX = useSpring(0, { damping: 25, stiffness: 600, mass: 0.1 });
  const cursorY = useSpring(0, { damping: 25, stiffness: 600, mass: 0.1 });

  useEffect(() => {
    setMounted(true);
    const mobile = window.matchMedia('(pointer: coarse)').matches;
    setIsMobile(mobile);

    if (mobile) return;

    const moveCursor = (e: MouseEvent) => {
      innerX.set(e.clientX - 4);
      innerY.set(e.clientY - 4);
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a') || target.closest('button') || target.closest('.magnetic') || target.closest('input') || target.closest('textarea')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY, innerX, innerY]);

  if (!mounted || isMobile) {
    return null;
  }

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference shadow-sm hidden md:block"
        style={{
          x: innerX,
          y: innerY,
        }}
        animate={{
          opacity: isHovering ? 0 : 1,
        }}
        transition={{ duration: 0.15, ease: 'linear' }}
      />
      
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-white pointer-events-none z-[9998] mix-blend-difference hidden md:block"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          scale: isHovering ? 1.8 : 1,
          backgroundColor: isHovering ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0)',
        }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
      />
    </>
  );
}
