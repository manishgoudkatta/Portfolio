import { GraduationCap, MapPin, Award, Calendar } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden reveal-on-scroll">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Who I Am</span>
          <h2 className="text-4xl font-extrabold text-white mt-2 tracking-tight">About Me</h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-violet-600 to-cyan-400 rounded-full mx-auto mt-4" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Bio text (Left column) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <p className="text-slate-300 text-lg leading-relaxed font-light">
              I am a passionate Computer Science Engineering undergraduate student with a deep fascination for building scalable, performant software systems. My journey in tech began with curiosity about how network routing and web logic works, and it has evolved into a relentless engineering pursuit.
            </p>
            <p className="text-slate-300 text-lg leading-relaxed font-light">
              I specialize in backend engineering, core systems protocols, and building distributed setups. I'm highly competent in C++ data structures and algorithms, event-driven designs, and containerized architectures. I believe in writing modular, highly testable code that simplifies complex operations.
            </p>

            {/* Quick Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <div className="flex items-center gap-4 bg-white/3 border border-white/5 p-4 rounded-2xl hover:border-cyan-500/20 hover:bg-white/5 transition-all">
                <div className="w-10 h-10 rounded-xl bg-violet-600/10 text-violet-400 flex items-center justify-center shrink-0">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-slate-500 font-bold">Education</span>
                  <span className="block text-sm font-semibold text-white">B.E. Computer Science</span>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white/3 border border-white/5 p-4 rounded-2xl hover:border-cyan-500/20 hover:bg-white/5 transition-all">
                <div className="w-10 h-10 rounded-xl bg-cyan-600/10 text-cyan-400 flex items-center justify-center shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-slate-500 font-bold">Location</span>
                  <span className="block text-sm font-semibold text-white">Hyderabad, India</span>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white/3 border border-white/5 p-4 rounded-2xl hover:border-cyan-500/20 hover:bg-white/5 transition-all">
                <div className="w-10 h-10 rounded-xl bg-pink-600/10 text-pink-400 flex items-center justify-center shrink-0">
                  <Award size={20} />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-slate-500 font-bold">CGPA</span>
                  <span className="block text-sm font-semibold text-white">9.6 / 10.0</span>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white/3 border border-white/5 p-4 rounded-2xl hover:border-cyan-500/20 hover:bg-white/5 transition-all">
                <div className="w-10 h-10 rounded-xl bg-violet-600/10 text-violet-400 flex items-center justify-center shrink-0">
                  <Calendar size={20} />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-slate-500 font-bold">Graduating</span>
                  <span className="block text-sm font-semibold text-white">July 2027</span>
                </div>
              </div>
            </div>

            {/* Sub-lists */}
            <div className="flex flex-col gap-6 mt-6">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-3">Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {['Systems Programming', 'Backend Engineering', 'Distributed Systems', 'Competitive Programming', 'Cloud Architectures'].map(interest => (
                    <span key={interest} className="px-3.5 py-1.5 rounded-xl border border-violet-500/15 bg-violet-500/5 text-violet-300 text-xs font-semibold hover:bg-violet-500/12 transition-all">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-3">Languages</h4>
                <div className="flex flex-wrap gap-2">
                  {['English', 'Telugu', 'Hindi'].map(lang => (
                    <span key={lang} className="px-3.5 py-1.5 rounded-xl border border-cyan-500/15 bg-cyan-500/5 text-cyan-300 text-xs font-semibold hover:bg-cyan-500/12 transition-all">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Stats blocks (Right column) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 w-full">
            <div className="bg-white/2 border border-white/5 p-6 rounded-3xl text-center hover:border-violet-500/20 hover:bg-white/3 hover:shadow-[0_10_20_rgba(139,92,246,0.05)] transition-all">
              <span className="block text-4xl font-extrabold text-white tracking-tight mb-2">780+</span>
              <span className="block text-xs text-slate-400 font-medium tracking-wide uppercase">LeetCode Solved</span>
            </div>
            <div className="bg-white/2 border border-white/5 p-6 rounded-3xl text-center hover:border-cyan-500/20 hover:bg-white/3 hover:shadow-[0_10_20_rgba(6,182,212,0.05)] transition-all">
              <span className="block text-4xl font-extrabold text-white tracking-tight mb-2">9.6</span>
              <span className="block text-xs text-slate-400 font-medium tracking-wide uppercase">University CGPA</span>
            </div>
            <div className="bg-white/2 border border-white/5 p-6 rounded-3xl text-center hover:border-pink-500/20 hover:bg-white/3 hover:shadow-[0_10_20_rgba(236,72,153,0.05)] transition-all">
              <span className="block text-4xl font-extrabold text-white tracking-tight mb-2">1st</span>
              <span className="block text-xs text-slate-400 font-medium tracking-wide uppercase">Hackathon Winner</span>
            </div>
            <div className="bg-white/2 border border-white/5 p-6 rounded-3xl text-center hover:border-violet-500/20 hover:bg-white/3 hover:shadow-[0_10_20_rgba(139,92,246,0.05)] transition-all">
              <span className="block text-4xl font-extrabold text-white tracking-tight mb-2">Top 1.5%</span>
              <span className="block text-xs text-slate-400 font-medium tracking-wide uppercase">EAMCET Rank</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
