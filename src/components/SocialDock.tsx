'use client';

import { Github, Linkedin, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

const socialLinks = [
  { icon: Github, name: 'GitHub', color: 'group-hover:text-white', glow: 'group-hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]', delay: 0, href: 'https://github.com/Abhishek9268' },
  { icon: Linkedin, name: 'LinkedIn', color: 'group-hover:text-[#0077B5]', glow: 'group-hover:shadow-[0_0_20px_rgba(0,119,181,0.6)]', delay: 0.1, href: 'https://www.linkedin.com/in/abhishek-chaurasia-27b7b2360/' },
  { icon: Instagram, name: 'Instagram', color: 'group-hover:text-pink-500', glow: 'group-hover:shadow-[0_0_20px_rgba(236,72,153,0.6)]', delay: 0.2, href: 'https://www.instagram.com/abhishekchaurasia_18?igsh=bHc4OHUwcnR5cm45' },
];

export default function SocialDock() {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] flex gap-4 p-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden">
      {socialLinks.map((item, index) => (
        <motion.a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ y: 50, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 20, delay: item.delay }}
          whileHover={{ scale: 1.2 }}
          className={`group relative p-3 rounded-full transition-all duration-300 bg-white/5 border border-white/5 ${item.glow}`}
        >
          <item.icon size={20} className={`text-white/60 transition-colors duration-300 ${item.color}`} />
        </motion.a>
      ))}
    </div>
  );
}
