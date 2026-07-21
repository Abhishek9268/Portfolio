'use client';

import { useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import MagneticWrapper from './MagneticWrapper';
import { Copy, Check, ArrowUpRight, Instagram, Linkedin, FileText, Send, Github } from 'lucide-react';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState("Send Message");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult("Sending....");

    // Cast target to HTMLFormElement so FormData works automatically
    const formData = new FormData(event.target as HTMLFormElement);

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Message Sent!");
      (event.target as HTMLFormElement).reset();
    } else {
      console.log("Error", data);
      setResult("Error!");
    }

    setTimeout(() => setResult('Send Message'), 3000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText('Abhishekchaurasia5201@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // SVG for Behance since Lucide doesn't have it natively
  const BehanceIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 10c0-1.11.89-2 2-2h4v8H8c-1.11 0-2-.89-2-2v-4zm12 5h-4a4 4 0 0 1 0-8h4v2h-4v2h4v4z" />
      <path d="M14 8h4v-2h-4v2z" />
    </svg>
  );

  return (
    <section className="relative min-h-[100dvh] bg-[#050505] flex items-center justify-center py-12 md:py-32 px-6 md:px-24 overflow-hidden z-10">

      <div className="relative z-10 max-w-7xl w-full flex flex-col md:flex-row gap-6 md:gap-8">


        {/* Left Side: Typography & Contact Form */}
        <div className="flex-1 flex flex-col justify-between">
          <div className="mb-10 md:mb-16">
            <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-white/90 font-[family-name:var(--font-playfair)]">
              Let's Stay<br />
            </h2>
            <h2 className="text-6xl sm:text-7xl md:text-9xl text-[#DAA520] font-[family-name:var(--font-caveat)] -mt-4 md:-mt-10 ml-4 md:ml-16 transform -rotate-3">
              Connected.
            </h2>
          </div>

          <form onSubmit={onSubmit} className="flex flex-col gap-4 md:gap-6 max-w-md bg-white/5 p-5 sm:p-8 rounded-3xl backdrop-blur-xl border border-white/10 shadow-2xl relative">
            <input type="hidden" name="access_key" value="d8bfb7e8-1c91-49a8-986e-f920f620187d" />
            <input type="hidden" name="subject" value="New Contact Form Submission" />
            <input type="hidden" name="from_name" value="Portfolio Contact Form" />

            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-white/60">Name</label>
              <input type="text" id="name" name="name" placeholder="Your Name" required className="bg-transparent border-b border-white/20 focus:border-[#DAA520] transition-colors pb-2 text-white outline-none" />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-white/60">Email</label>
              <input type="email" id="email" name="email" placeholder="Your Email" required className="bg-transparent border-b border-white/20 focus:border-[#DAA520] transition-colors pb-2 text-white outline-none" />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="user_subject" className="text-sm font-medium text-white/60">Subject</label>
              <input type="text" id="user_subject" name="user_subject" placeholder="Subject" required className="bg-transparent border-b border-white/20 focus:border-[#DAA520] transition-colors pb-2 text-white outline-none" />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium text-white/60">Brief Message</label>
              <textarea id="message" name="message" rows={3} placeholder="Your Message" required className="bg-transparent border-b border-white/20 focus:border-[#DAA520] transition-colors pb-2 text-white outline-none resize-none" />
            </div>

            <MagneticWrapper>
              <button type="submit" disabled={result !== 'Send Message'} className="group relative w-full inline-flex items-center justify-center gap-2 mt-4 py-3 rounded-full bg-white text-black font-semibold overflow-hidden disabled:bg-gray-400">
                <span className="relative z-10 flex items-center gap-2">{result} <Send size={16} /></span>
                <div className="absolute inset-0 bg-[#DAA520] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </button>
            </MagneticWrapper>
          </form>
        </div>

        {/* Right Side: Bento Links */}
        <div className="flex-[0.8] flex flex-col gap-4 md:gap-6">

          <div className="p-5 sm:p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 flex flex-col justify-center h-full">
            <p className="text-white/50 text-sm font-medium uppercase tracking-widest mb-4">Direct Contact</p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-black/40 border border-white/5 group hover:border-white/20 transition-all overflow-hidden lg:gap-8">
                <span className="text-sm md:text-base font-mono text-white/80 select-all truncate">Abhishekchaurasia5201@gmail.com</span>
                <MagneticWrapper>
                  <button onClick={handleCopy} className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-all text-white">
                    {copied ? <Check size={18} className="text-[#DAA520]" /> : <Copy size={18} />}
                  </button>
                </MagneticWrapper>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-6 h-full text-white/80">
            {/* Shimmering Resume Button */}
            <div className="relative group col-span-2 md:col-span-1 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-xl overflow-hidden shadow-2xl p-5 sm:p-8 flex flex-col items-center justify-center min-h-[140px] md:min-h-[160px]">
              {/* Shimmer overlay */}
              <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              <MagneticWrapper>
                <a href="https://drive.google.com/file/d/1hgRBbzOt2Er8EeEore6VW_eky5MwZlQW/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="relative z-10 flex flex-col items-center gap-3">
                  <div className="p-4 bg-white/10 rounded-full group-hover:bg-white group-hover:text-black transition-colors">
                    <FileText size={24} />
                  </div>
                  <span className="font-medium text-sm">View Resume</span>
                </a>
              </MagneticWrapper>
            </div>

            {/* Social Grid */}
            <div className="col-span-2 md:col-span-1 grid grid-cols-2 gap-4">
              {[
                { icon: Linkedin, label: 'LinkedIn', color: 'hover:bg-[#0077B5]', href: 'https://www.linkedin.com/in/abhishek-chaurasia-27b7b2360/' },
                { icon: Github, label: 'GitHub', color: 'hover:bg-white/10', href: 'https://github.com/Abhishek9268' },
                { icon: Instagram, label: 'Instagram', color: 'hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7]', href: 'https://www.instagram.com/abhishekchaurasia_18?igsh=bHc4OHUwcnR5cm45' },
                { icon: ArrowUpRight, label: 'Other', color: 'hover:bg-[#DAA520]', href: '#' }
              ].map((social, i) => (
                <MagneticWrapper key={i}>
                  <a href={social.href} target={social.href !== '#' ? "_blank" : undefined} rel={social.href !== '#' ? "noopener noreferrer" : undefined} className={`flex flex-col items-center justify-center h-full min-h-[80px] md:min-h-[100px] border border-white/10 bg-white/5 rounded-3xl transition-all duration-300 ${social.color} hover:border-transparent group`}>
                    <social.icon className="text-white/60 group-hover:text-white transition-colors" />
                  </a>
                </MagneticWrapper>
              ))}
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
