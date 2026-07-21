'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import ScrollyCanvas from '@/components/ScrollyCanvas';
import AboutSection from '@/components/AboutSection';
import Projects from '@/components/Projects';
import ContactSection from '@/components/ContactSection';
import SocialDock from '@/components/SocialDock';
import CustomCursor from '@/components/CustomCursor';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 0.9,     // Snappier, faster scroll response (reduced from 1.2s)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      gestureOrientation: 'vertical',
      smoothWheel: true,
      smoothTouch: true, // Smooth touch interactions
      syncTouch: true,   // Synchronize touch scroll physics
      wheelMultiplier: 1.1,  // Faster desktop scroll wheel navigation (up from 1.0)
      touchMultiplier: 1.8,  // Faster, more responsive mobile touch scrolling swipes (up from 1.5)
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        <motion.main 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-[#050505] text-white selection:bg-yellow-400 selection:text-black min-h-screen cursor-none"
        >
          <ScrollyCanvas />
          <AboutSection />
          <Projects />
          <ContactSection />
          <SocialDock />
        </motion.main>
      </AnimatePresence>
    </>
  );
}
