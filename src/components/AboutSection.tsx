'use client';
import { motion } from 'framer-motion';
import MagneticWrapper from './MagneticWrapper';
import { ArrowRightCircle, Coffee, Music, PenTool } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="relative min-h-[100dvh] bg-[#050505] py-12 md:py-32 px-6 md:px-24 overflow-hidden z-10 flex items-center">

      {/* Subtle Light-Gray Grid Pattern on Dark Background */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-10"
        style={{
          backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.4) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 items-center">

        {/* Left Column: Text Content */}
        <div className="flex flex-col items-start gap-6 md:gap-8">

          {/* Available for Work Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md shadow-xl">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-xs font-semibold text-white/80 uppercase tracking-widest">Available for Work</span>
          </div>

          <div>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter text-white mb-4 md:mb-6 leading-tight">
              Hey there! I’m <span className="text-[#DAA520] font-[family-name:var(--font-caveat)] font-normal text-5xl sm:text-6xl md:text-8xl inline-block -rotate-2 origin-left">Abhishek</span>,
            </h2>
            <p className="text-xl md:text-3xl text-white/90 font-medium leading-relaxed tracking-tight">
              a Full Stack Web Developer.
            </p>
          </div>

          <div className="text-base md:text-lg text-white/60 leading-relaxed font-light space-y-4 md:space-y-6 max-w-xl">
            <p>
              I am a Third-year BA student and a passionate Full Stack Developer dedicated to building responsive, high-performance web applications. With a technical foundation in HTML, CSS, JavaScript, React, and Python, I focus on merging clean, modern interface design with efficient back-end functionality.
            </p>
            <p>
              I thrive on solving complex problems and am constantly refining my skills to create impactful, user-centric digital solutions. My goal is to stay at the forefront of emerging technologies while growing as a professional developer and delivering high-quality web experiences.
            </p>
          </div>

          <MagneticWrapper>
            <a href="https://drive.google.com/file/d/1hgRBbzOt2Er8EeEore6VW_eky5MwZlQW/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-4 bg-white hover:bg-[#DAA520] text-black transition-all duration-300 px-8 py-4 rounded-full font-bold mt-4 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(218,165,32,0.4)]">
              View Resume
              <ArrowRightCircle size={20} className="text-green-600 transition-colors" />
            </a>
          </MagneticWrapper>

        </div>

        {/* Right Column: Polaroid Scrapbook Frame */}
        <div className="relative flex justify-center lg:justify-end perspective-1000 mt-8 lg:mt-0">

          {/* Floating Decor / Icons representing personality */}
          <motion.div animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -top-8 -left-8 md:-left-16 bg-white/5 p-4 rounded-full backdrop-blur-xl border border-white/10 z-20 shadow-2xl hidden sm:block">
            <Coffee className="text-[#DAA520]" size={24} />
          </motion.div>
          <motion.div animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} className="absolute bottom-12 -right-4 md:-right-12 bg-white/5 p-4 rounded-full backdrop-blur-xl border border-white/10 z-20 shadow-2xl hidden sm:block">
            <Music className="text-green-400" size={24} />
          </motion.div>
          <motion.div animate={{ y: [0, -5, 0], rotate: [0, -15, 0] }} transition={{ duration: 6, repeat: Infinity, delay: 2 }} className="absolute top-1/2 -left-12 bg-white/5 p-3 rounded-full backdrop-blur-xl border border-white/10 z-20 shadow-2xl hidden md:block">
            <PenTool className="text-pink-400" size={20} />
          </motion.div>

          <MagneticWrapper>
            <motion.div
              initial={{ rotate: 4, scale: 0.95 }}
              whileHover={{ rotate: 1, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="relative w-[280px] sm:w-[320px] md:w-[420px] aspect-[4/5] bg-[#fdfdfd] p-4 pb-12 sm:pb-16 md:p-6 md:pb-24 shadow-[0_30px_60px_rgba(0,0,0,0.8)] rounded-sm transform origin-bottom-right"
            >
              {/* Red Push Pin */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 z-30 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-5 h-5 bg-gradient-to-br from-red-500 to-red-700 rounded-full shadow-lg border-[1px] border-red-900" />
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-1 h-6 bg-gray-400/90 -z-10 shadow-md" />
                <div className="absolute top-9 left-1/4 w-2 h-2 bg-black rounded-full opacity-30 shadow-2xl" />
              </div>

              {/* Photo Area */}
              <div className="w-full h-full overflow-hidden border border-gray-300 shadow-inner group relative bg-neutral-900">
                {/* Premium Grayscale Hover Reveal Filter */}
                <div className="w-full h-full bg-center bg-cover bg-no-repeat transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105 group-hover:grayscale-0 grayscale" style={{ backgroundImage: 'url("/img/abhishek-image.jpeg")' }}>
                  {/* Heavy Grain Mask directly overlaying photo */}
                  <div className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none" style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%222%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E")'
                  }} />
                </div>
              </div>

              {/* Handwritten Minimalist Caption */}
              <div className="absolute bottom-4 left-0 w-full text-center">
                <span className="font-[family-name:var(--font-caveat)] text-2xl sm:text-3xl md:text-4xl text-gray-800 font-medium opacity-80 -rotate-2 inline-block">Abhishek</span>
              </div>
            </motion.div>
          </MagneticWrapper>

        </div>
      </div>
    </section>
  );
}
