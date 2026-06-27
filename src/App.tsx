import { useEffect } from 'react';
import './App.css';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';

function App() {
  useEffect(() => {
    // Intersection Observer for scroll reveals
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target); // Reveal once
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-app">
      {/* Dynamic Background Canvas */}
      <BackgroundCanvas />

      {/* Floating Ambient Glow Background Accents */}
      <div className="bg-glow-spot bg-glow-1"></div>
      <div className="bg-glow-spot bg-glow-2"></div>
      <div className="bg-glow-spot bg-glow-3"></div>

      {/* Sticky Header */}
      <Navbar />

      {/* Main Sections */}
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#0c0b14]/40 py-8 mt-16 text-center md:text-left">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-slate-400 text-sm">
              &copy; {new Date().getFullYear()} <span className="text-white font-semibold">Katta Manish Goud</span>. All Rights Reserved.
            </p>
            <p className="text-slate-600 text-xs mt-1">
              Built with React, TypeScript, & Tailwind CSS v4.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-slate-400 hover:text-cyan-400 text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Back to Top &uarr;
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
