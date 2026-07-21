'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Database, Layout, Smartphone, Globe, Github, ExternalLink, X, CheckCircle2, Sparkles, Server, Cpu, Layers } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  type: string;
  description: string;
  mockup: string;
  icon: any;
  gridClass: string;
  frontend: string[];
  backend: string[];
  database?: string[];
  deployment?: string[];
  tools?: string[];
  features?: string[];
  highlights?: string[];
  tags?: string[];
  link: string;
  github?: string;
}

const projects: Project[] = [
  {
    id: 'dentmedhub-ecommerce',
    title: 'DentMedHub',
    type: 'Full Stack Dental E-Commerce Marketplace',
    description: 'DentMedHub is a modern B2B and B2C dental marketplace platform designed to connect dental professionals, clinics, and vendors on a single platform. The platform allows users to browse and purchase dental products, manage orders, track deliveries, request refunds, and interact with an AI-powered customer support chatbot.',
    mockup: '/img/Dentmedhub Cover.png',
    icon: Globe,
    gridClass: 'md:col-span-3 md:row-span-1',
    frontend: ['React.js', 'Vite', 'Tailwind CSS', 'Redux Toolkit'],
    backend: ['Node.js', 'Express.js'],
    database: ['MySQL (Aiven Cloud)'],
    deployment: ['Vercel', 'Render', 'Aiven Cloud'],
    tools: ['Git', 'GitHub', 'REST APIs'],
    features: [
      'User Authentication and Role Management (Admin, Vendor, Customer)',
      'Product Listing and Category Management',
      'Vendor Dashboard for Product and Order Management',
      'Shopping Cart and Secure Checkout System',
      'Order Tracking and Refund Management',
      'AI Chatbot Integration for Customer Support',
      'Delivery ETA using Pincode Integration',
      'Responsive Design for Desktop and Mobile Devices',
      'Admin Dashboard with Analytics and User Management'
    ],
    highlights: [
      'Built a scalable full-stack architecture.',
      'Implemented real-time order and refund tracking.',
      'Designed a professional blue and white UI/UX.',
      'Integrated AI chatbot for enhanced customer experience.'
    ],
    tags: ['React', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS', 'Redux', 'AI Chatbot', 'E-commerce', 'Full Stack Development'],
    link: 'https://dentmedhub.com/',
    github: 'https://github.com/Abhishek9268/DentMedHub'
  },
  {
    id: 'half-fried-ecommerce',
    title: 'Half Fried E-Commerce',
    type: 'Full Stack E-Commerce Platform',
    description: 'A premium full-stack food e-commerce platform featuring high-quality gourmet items, an ultra-modern dark glassmorphic UI, Redux state management, secure JWT authentication, and seamless Razorpay payment integration.',
    mockup: '/img/Half-fried-cover.png',
    icon: Globe,
    gridClass: 'md:col-span-3 md:row-span-1',
    frontend: ['React', 'Redux Toolkit', 'Tailwind CSS', 'Vite'],
    backend: ['Node.js', 'Express', 'MySQL', 'Razorpay'],
    link: 'https://half-fried-ecommerce.vercel.app/',
    github: 'https://github.com/Abhishek9268/Half-Fried-Ecommerce'
  },
  {
    id: 'ecommerce-platform',
    title: 'Culture of Internet Website',
    type: 'Frontend Website',
    description: 'Worked on the front-end of a digital education platform, focusing on responsive design, UI improvements, and user experience using HTML, CSS, and JavaScript.',
    mockup: '/img/culture-of-internet-img.png',
    icon: Globe,
    gridClass: 'md:col-span-2 md:row-span-1',
    frontend: ['HTML', 'CSS', 'JavaScript'],
    backend: [],
    link: 'https://cultureofinternet.com/',
    github: 'https://github.com/Abhishek9268/cultureofinternet-Project'
  },
  {
    id: 'ai-dashboard',
    title: 'Culture of Marketing Website',
    type: 'Frontend Website',
    description: 'Worked on the front-end of the Culture of Marketing website, creating pages and making UI improvements to enhance user experience and responsiveness.',
    mockup: '/img/culture-of-marketing-img.png',
    icon: Layout,
    gridClass: 'md:col-span-1 md:row-span-1',
    frontend: ['HTML', 'CSS', 'JavaScript'],
    backend: ['Python'],
    link: 'https://cultureofmarketing.com/',
    github: 'https://github.com/Abhishek9268/cultureofmarketing-Project'
  },
  {
    id: 'social-network',
    title: 'Full Stack Website',
    type: 'Full Stack Website',
    description: 'Worked on the development of the Job Vacancy Result website, a platform that provides job updates, results, and notifications. Contributed to both front-end and back-end.',
    mockup: '/img/job-vacancy-result-img.png',
    icon: Smartphone,
    gridClass: 'md:col-span-1 md:row-span-1',
    frontend: ['HTML', 'CSS', 'JavaScript'],
    backend: ['PHP', 'Database'],
    link: 'https://jobvacancyresult.com/',
    github: 'https://github.com/Abhishek9268/jobvacancyresult'
  },
  {
    id: 'fintech-wallet',
    title: 'Culture Of Internet (Bundle)',
    type: 'Full Stack Website',
    description: 'I developed the frontend of the “Culture of Internet Bundle” website, creating responsive pages like Bundle, Pricing, Refer & Earn, and About Us.',
    mockup: '/img/culture-bundle.png',
    icon: Database,
    gridClass: 'md:col-span-2 md:row-span-1',
    frontend: ['HTML', 'CSS', 'JavaScript'],
    backend: ['PHP'],
    link: 'https://cultureofinternet-bundle.netlify.app/',
    github: 'https://github.com/Abhishek9268/bundle'
  },
  {
    id: 'ai-recipe',
    title: 'AI Recipe Generator',
    type: 'Full Stack Website',
    description: 'A modern, production-ready AI Recipe Generator website built using React, Tailwind CSS, and Framer Motion with an authentic Stitch-style interface.',
    mockup: '/img/Screenshots/Ai-recipe-Maker.webp',
    icon: Globe,
    gridClass: 'md:col-span-1 md:row-span-1',
    frontend: ['React', 'Tailwind', 'Framer'],
    backend: ['AI API'],
    link: 'https://ai-recipe-maker08.netlify.app/',
    github: 'https://github.com/Abhishek9268/Ai-Recipe-Maker.git'
  },
  {
    id: 'chatterbox-ai',
    title: 'ChatterBox.AI',
    type: 'Full Stack Website',
    description: 'A professional AI chat interface with a premium, ChatGPT-inspired aesthetic. Features smooth animations, dynamic models, and tool management.',
    mockup: '/img/Screenshots/ChatterBox AI.webp',
    icon: Layout,
    gridClass: 'md:col-span-1 md:row-span-1',
    frontend: ['Next.js', 'CSS', 'Animations'],
    backend: ['OpenRouter API'],
    link: 'https://chatterrbox-ai.netlify.app/',
    github: 'https://github.com/Abhishek9268/ChatterBox.Ai.git'
  },
  {
    id: 'resume-builder',
    title: 'AI Resume Builder',
    type: 'Full Stack Website',
    description: 'An intelligent AI Resume Builder that leverages large language models to generate professional, tailored resumes with a clean, dynamic interface.',
    mockup: '/img/Screenshots/Ai-Resume-Builder.webp',
    icon: Smartphone,
    gridClass: 'md:col-span-1 md:row-span-1',
    frontend: ['Next.js', 'Tailwind', 'Framer'],
    backend: ['OpenAI API'],
    link: 'https://ai-resume-builder08.netlify.app/',
    github: 'https://github.com/Abhishek9268/AI-Resume-Builder.git'
  }
];

export default function Projects() {
  const containerRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    setIsMobile(window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const responsiveTitleY = isMobile ? 0 : titleY;

  return (
    <section ref={containerRef} className="min-h-[100dvh] bg-[#050505] relative z-20 px-6 py-12 md:px-24 md:py-32">
      <div className="max-w-7xl mx-auto w-full">

        <motion.h2
          style={{ y: responsiveTitleY }}
          className="text-4xl sm:text-5xl md:text-8xl font-bold tracking-tighter text-white mb-10 md:mb-20 drop-shadow-2xl"
        >
          Featured <span className="text-white/30 italic">Work.</span>
        </motion.h2>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[auto]">
          {projects.map((project, index) => {
            const isHorizontal = project.gridClass.includes('col-span-3');
            return (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: isMobile ? "-20px" : "-100px" }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={`relative group overflow-hidden force-rounded-clip bg-[#0a0a0a] rounded-[24px] border border-white/5 hover:border-green-500/30 transition-all duration-700 flex ${isHorizontal ? 'flex-col md:flex-row' : 'flex-col'} ${project.gridClass} shadow-2xl cursor-pointer`}
              >
                {/* Clean Light-Grid Background internal to Card */}
                <div
                  className="absolute inset-0 pointer-events-none z-0 opacity-[0.02] group-hover:opacity-[0.06] transition-opacity duration-700"
                  style={{
                    backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.5) 1px, transparent 1px)',
                    backgroundSize: '24px 24px'
                  }}
                />

                {/* Top Section: High-Quality Modern Mockup */}
                <div className={`relative ${isHorizontal ? 'h-64 md:h-auto md:w-[45%] min-h-[300px]' : 'h-48 md:h-56 w-full'} bg-gradient-to-t from-white/5 to-transparent flex items-end justify-center pt-8 px-6 overflow-hidden force-rounded-clip`}>

                  {/* Floating Action Links (Live + GitHub) */}
                  <div className="absolute top-6 right-6 z-30 flex flex-col gap-3" onClick={(e) => e.stopPropagation()}>
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-white hover:text-[#DAA520] hover:bg-black/80 transition-all shadow-xl hover:scale-110 active:scale-95" title="Visit Website">
                        <ExternalLink size={16} />
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-white hover:text-green-400 hover:bg-black/80 transition-all shadow-xl hover:scale-110 active:scale-95" title="GitHub Repository">
                        <Github size={16} />
                      </a>
                    )}
                  </div>

                  <div
                    className={`relative w-[90%] h-full rounded-t-2xl force-rounded-clip shadow-2xl transform translate-y-8 group-hover:translate-y-4 group-hover:scale-105 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${isHorizontal ? 'md:translate-y-12 md:group-hover:translate-y-6' : ''}`}
                    style={{
                      backgroundImage: `url("${encodeURI(project.mockup)}")`,
                      backgroundSize: isHorizontal ? 'contain' : 'cover',
                      backgroundPosition: isHorizontal ? 'center center' : 'top center',
                      backgroundRepeat: 'no-repeat'
                    }}
                  >
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
                  </div>
                </div>

                {/* Bottom Section: Details & Dual Tech Stack Division */}
                <div className="relative z-10 flex flex-col flex-1 p-5 md:p-6 bg-[#0a0a0a] justify-center">

                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-full bg-green-500/10 text-green-400">
                        <project.icon size={14} />
                      </div>
                      <span className="text-green-400 font-mono text-[10px] md:text-xs uppercase tracking-widest font-semibold">{project.type}</span>
                    </div>

                    {/* View details hint */}
                    <span className="text-[10px] text-white/40 group-hover:text-green-400 font-mono transition-colors">
                      Click for details &rarr;
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2 tracking-tight">{project.title}</h3>
                  <p className="text-white/60 text-xs md:text-sm leading-relaxed mb-6 max-w-xl font-light line-clamp-3">
                    {project.description}
                  </p>

                  {/* Frontend & Backend Dedicated Sub-Boxes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-auto mb-2">

                    {/* Frontend Glass Box */}
                    {project.frontend && project.frontend.length > 0 && (
                      <div className="flex flex-col gap-3 p-3 md:p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 group-hover:bg-white/10 transition-colors duration-500">
                        <div className="flex items-center gap-2">
                          <Layout className="text-[#DAA520]" size={16} />
                          <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Frontend Environment</span>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-auto">
                          {project.frontend.map(tech => (
                            <span key={tech} className="text-xs px-2.5 py-1 rounded-md bg-black/40 text-white/80 border border-white/5">{tech}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Backend Glass Box */}
                    {project.backend && project.backend.length > 0 && (
                      <div className="flex flex-col gap-3 p-3 md:p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 group-hover:bg-white/10 transition-colors duration-500">
                        <div className="flex items-center gap-2">
                          <Database className="text-green-400" size={16} />
                          <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Backend Architecture</span>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-auto">
                          {project.backend.map(tech => (
                            <span key={tech} className="text-xs px-2.5 py-1 rounded-md bg-black/40 text-white/80 border border-white/5">{tech}</span>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>

                </div>

              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Comprehensive Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            data-lenis-prevent="true"
            data-lenis-prevent-wheel="true"
            data-lenis-prevent-touch="true"
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 md:p-8 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent="true"
              data-lenis-prevent-wheel="true"
              data-lenis-prevent-touch="true"
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] bg-[#0c0c0c] border border-white/10 rounded-3xl overflow-y-auto shadow-2xl p-6 md:p-10 text-white selection:bg-green-500 selection:text-black scrollbar-thin scrollbar-thumb-white/20"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-all z-20"
              >
                <X size={20} />
              </button>

              {/* Header */}
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 font-mono text-xs uppercase tracking-widest font-semibold">
                  {selectedProject.type}
                </span>
              </div>

              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white">
                {selectedProject.title}
              </h2>

              {/* Banner Image */}
              <div className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden border border-white/10 bg-neutral-950 mb-8 shadow-inner">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url("${encodeURI(selectedProject.mockup)}")` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-transparent" />
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-white/90 mb-2 flex items-center gap-2">
                  <Sparkles size={18} className="text-[#DAA520]" /> Overview
                </h3>
                <p className="text-white/70 leading-relaxed text-sm md:text-base font-light">
                  {selectedProject.description}
                </p>
              </div>

              {/* Highlights */}
              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <div className="mb-8 p-5 rounded-2xl bg-white/5 border border-white/10">
                  <h3 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
                    <Sparkles size={16} className="text-green-400" /> Project Highlights
                  </h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-white/80">
                    {selectedProject.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 size={16} className="text-green-400 mt-0.5 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Key Features */}
              {selectedProject.features && selectedProject.features.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-white/90 mb-3 flex items-center gap-2">
                    <Layers size={18} className="text-[#DAA520]" /> Key Features
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedProject.features.map((feature, i) => (
                      <div key={i} className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 flex items-start gap-3">
                        <div className="p-1 rounded-full bg-green-500/20 text-green-400 shrink-0 mt-0.5">
                          <CheckCircle2 size={14} />
                        </div>
                        <span className="text-xs md:text-sm text-white/80 font-light">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack Breakdown */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-white/90 mb-4 flex items-center gap-2">
                  <Cpu size={18} className="text-green-400" /> Tech Stack & Tools
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {selectedProject.frontend && selectedProject.frontend.length > 0 && (
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-2 mb-2 text-[#DAA520]">
                        <Layout size={16} />
                        <span className="text-xs font-bold uppercase tracking-wider">Frontend</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.frontend.map((t) => (
                          <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-black/60 text-white/80 border border-white/10">{t}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProject.backend && selectedProject.backend.length > 0 && (
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-2 mb-2 text-green-400">
                        <Server size={16} />
                        <span className="text-xs font-bold uppercase tracking-wider">Backend</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.backend.map((t) => (
                          <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-black/60 text-white/80 border border-white/10">{t}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProject.database && selectedProject.database.length > 0 && (
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-2 mb-2 text-blue-400">
                        <Database size={16} />
                        <span className="text-xs font-bold uppercase tracking-wider">Database</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.database.map((t) => (
                          <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-black/60 text-white/80 border border-white/10">{t}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProject.deployment && selectedProject.deployment.length > 0 && (
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-2 mb-2 text-purple-400">
                        <Globe size={16} />
                        <span className="text-xs font-bold uppercase tracking-wider">Deployment</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.deployment.map((t) => (
                          <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-black/60 text-white/80 border border-white/10">{t}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProject.tools && selectedProject.tools.length > 0 && (
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-2 mb-2 text-pink-400">
                        <Cpu size={16} />
                        <span className="text-xs font-bold uppercase tracking-wider">Tools</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.tools.map((t) => (
                          <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-black/60 text-white/80 border border-white/10">{t}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Tags */}
              {selectedProject.tags && selectedProject.tags.length > 0 && (
                <div className="mb-8">
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span key={tag} className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 text-white/70 border border-white/10">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
                {selectedProject.link && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-500 hover:bg-green-400 text-black font-bold text-sm transition-all shadow-lg hover:shadow-green-500/20"
                  >
                    <ExternalLink size={16} /> Visit Website
                  </a>
                )}
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white font-bold text-sm transition-all"
                  >
                    <Github size={16} /> GitHub Repository
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
