import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';

export function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden reveal-on-scroll">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">My Journey</span>
          <h2 className="text-4xl font-extrabold text-white mt-2 tracking-tight">Work Experience</h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-violet-600 to-cyan-400 rounded-full mx-auto mt-4" />
        </div>

        {/* Timeline body */}
        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-6 pl-10 md:pl-12 flex flex-col gap-12">
          
          {/* Saavik Solutions */}
          <div className="relative">
            {/* Timeline Dot Icon */}
            <div className="absolute -left-[53px] md:-left-[61px] top-4 w-11 h-11 rounded-full bg-[#12111d] border-2 border-violet-500 text-violet-400 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:scale-110 transition-transform duration-300">
              <Briefcase size={20} />
            </div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-panel p-6 md:p-8"
            >
              <div className="flex justify-between items-center flex-wrap gap-2 mb-4">
                <span className="px-3.5 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wide bg-cyan-500/10 border border-cyan-500/25 text-cyan-300">
                  Internship
                </span>
                <span className="text-sm font-semibold text-slate-500">
                  Feb 2026 – Apr 2026
                </span>
              </div>

              <h3 className="text-2xl font-extrabold text-white">Software Engineer Intern</h3>
              <h4 className="text-lg font-medium text-slate-300 mt-1 mb-6">
                Saavik Solutions <span className="text-slate-500 font-normal">| Hyderabad, India</span>
              </h4>

              <ul className="flex flex-col gap-3 mb-6">
                <li className="relative pl-6 text-slate-300 text-sm md:text-base leading-relaxed">
                  <span className="absolute left-0 top-1.5 text-cyan-400 text-xs">⚡</span>
                  Built an end-to-end Player Feed module (supporting text, photo, video, likes) using Next.js, Node.js, Prisma ORM, and PostgreSQL within a monorepo following MVC architecture.
                </li>
                <li className="relative pl-6 text-slate-300 text-sm md:text-base leading-relaxed">
                  <span className="absolute left-0 top-1.5 text-cyan-400 text-xs">⚡</span>
                  Engineered an AWS S3 Presigned URL pipeline for direct client-to-storage video uploads, eliminating backend bottlenecks.
                </li>
                <li className="relative pl-6 text-slate-300 text-sm md:text-base leading-relaxed">
                  <span className="absolute left-0 top-1.5 text-cyan-400 text-xs">⚡</span>
                  Built a content moderation microservice with a Pending → Approved → Rejected workflow using Clean Architecture and REST APIs to enforce feed integrity.
                </li>
                <li className="relative pl-6 text-slate-300 text-sm md:text-base leading-relaxed">
                  <span className="absolute left-0 top-1.5 text-cyan-400 text-xs">⚡</span>
                  Collaborated in an agile team of 10, delivering sprint tasks, authoring user stories, and participating in strict code reviews.
                </li>
              </ul>

              <div className="flex flex-wrap gap-2">
                {['Next.js', 'Node.js', 'Prisma ORM', 'PostgreSQL', 'Docker', 'AWS S3', 'REST APIs'].map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/5 border border-white/5 text-slate-400">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Osmania University */}
          <div className="relative">
            {/* Timeline Dot Icon */}
            <div className="absolute -left-[53px] md:-left-[61px] top-4 w-11 h-11 rounded-full bg-[#12111d] border-2 border-violet-500 text-violet-400 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:scale-110 transition-transform duration-300">
              <GraduationCap size={20} />
            </div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-panel p-6 md:p-8"
            >
              <div className="flex justify-between items-center flex-wrap gap-2 mb-4">
                <span className="px-3.5 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wide bg-pink-500/10 border border-pink-500/25 text-pink-300">
                  University
                </span>
                <span className="text-sm font-semibold text-slate-500">
                  Aug 2023 – Present
                </span>
              </div>

              <h3 className="text-2xl font-extrabold text-white">Bachelor of Engineering (B.E.) in CSE</h3>
              <h4 className="text-lg font-medium text-slate-300 mt-1 mb-4">University College of Engineering, Osmania University</h4>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                Focusing on core computer science subjects, including Data Structures & Algorithms, Object-Oriented Design, Operating Systems, Database Management Systems, and System Design. Maintaining a consistent 9.6 CGPA.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
