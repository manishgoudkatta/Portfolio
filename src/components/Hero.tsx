import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Eye, Download } from 'lucide-react';

export function Hero() {
  const [typedText, setTypedText] = useState('');

  const roles = [
    'Ready to solve any competitive problem',
    'Full-Stack Backend Developer',
    'Computer Science Student @ Osmania University'
  ];

  useEffect(() => {
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    let timer: any;

    const handleType = () => {
      const currentRole = roles[roleIdx];

      if (isDeleting) {
        setTypedText(currentRole.substring(0, charIdx - 1));
        charIdx--;
        typingSpeed = 50;
      } else {
        setTypedText(currentRole.substring(0, charIdx + 1));
        charIdx++;
        typingSpeed = 100;
      }

      if (!isDeleting && charIdx === currentRole.length) {
        typingSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        typingSpeed = 500;
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementTop = element.getBoundingClientRect().top;
      const currentScroll = window.scrollY || document.documentElement.scrollTop;
      const targetPosition = elementTop + currentScroll - headerOffset;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-40 md:pt-48 pb-20 text-center">
      <div className="max-w-4xl mx-auto px-6 flex flex-col items-center justify-center z-10 w-full h-full">
        
        {/* Profile Image Container - Large and Centered */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
          className="relative w-56 h-56 md:w-64 md:h-64 mb-10 group"
        >
          {/* Animated colorful rotating border */}
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-violet-600 via-cyan-400 to-pink-500 opacity-80 blur-sm group-hover:opacity-100 transition-opacity duration-300 animate-[spin_10s_linear_infinite]" />
          <div className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-violet-600 via-cyan-400 to-pink-500" />
          
          <div className="relative w-full h-full rounded-full bg-[#12111d] overflow-hidden border-2 border-white/12 z-10">
            <img 
              src="/profile.jpg" 
              alt="Katta Manish Goud" 
              className="w-full h-full object-cover select-none group-hover:scale-110 transition-transform duration-500 ease-out"
            />
          </div>
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-cyan-400 text-lg md:text-xl font-bold uppercase tracking-wider mb-3"
        >
          I'm a Software Engineer
        </motion.h2>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6"
        >
          Katta <span className="text-gradient">Manish Goud</span>
        </motion.h1>

        {/* Typing roles */}
        <div className="mb-6 min-h-[3rem] flex justify-center items-center">
          <span className="text-xl md:text-3xl font-extrabold text-cyan-400 border-r-2 border-cyan-400 typing-cursor pr-1">
            {typedText}
          </span>
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="max-w-2xl text-slate-400 text-base md:text-lg leading-relaxed mb-12"
        >
          Building elegant, scalable solutions to complex problems with clean code and cutting-edge backend systems engineering.
        </motion.p>

        {/* Action Buttons using pure Tailwind CSS classes */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 w-full mb-12 animate-fade-in"
        >
          <a 
            href="#contact" 
            onClick={(e) => handleScrollTo(e, 'contact')} 
            className="flex items-center justify-center gap-2.5 px-8 py-4 w-full sm:w-auto rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-bold text-sm tracking-wider shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          >
            <Mail size={16} /> Contact
          </a>
          <a 
            href="#projects" 
            onClick={(e) => handleScrollTo(e, 'projects')} 
            className="flex items-center justify-center gap-2.5 px-8 py-4 w-full sm:w-auto rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-bold text-sm tracking-wider hover:-translate-y-0.5 transition-all duration-300 backdrop-blur-md cursor-pointer"
          >
            <Eye size={16} /> View Projects
          </a>
          <a 
            href="/Katta_Manish_Goud_SWE_Resume.pdf" 
            download="Katta_Manish_Goud_SWE_Resume.pdf" 
            className="flex items-center justify-center gap-2.5 px-8 py-4 w-full sm:w-auto rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-bold text-sm tracking-wider hover:-translate-y-0.5 transition-all duration-300 backdrop-blur-md cursor-pointer"
          >
            <Download size={16} /> Download Resume
          </a>
        </motion.div>

        {/* Social Icons */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex gap-4"
        >
          {/* GitHub */}
          <a href="https://github.com/manishgoudkatta" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl border border-white/10 bg-white/2 text-slate-400 hover:text-white hover:border-violet-500/50 hover:bg-violet-500/10 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
          </a>
          {/* LinkedIn */}
          <a href="https://www.linkedin.com/in/katta-manish-goud-81b363322/" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl border border-white/10 bg-white/2 text-slate-400 hover:text-white hover:border-cyan-500/50 hover:bg-cyan-500/10 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
          {/* LeetCode */}
          <a href="https://leetcode.com/u/kattamanishgoud/" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl border border-white/10 bg-white/2 text-slate-400 hover:text-white hover:border-pink-500/50 hover:bg-pink-500/10 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4"></path><path d="m6 8-4 4 4 4"></path><path d="m14.5 4-5 16"></path></svg>
          </a>
          {/* Email */}
          <a href="mailto:manishgoud796@gmail.com" className="w-11 h-11 rounded-xl border border-white/10 bg-white/2 text-slate-400 hover:text-white hover:border-violet-500/50 hover:bg-violet-500/10 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1">
            <Mail size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
