import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Network, Bot, MessageSquare, Sparkles, ExternalLink } from 'lucide-react';

interface ProjectItem {
  id: string;
  title: string;
  category: 'systems' | 'ai' | 'fullstack';
  description: string;
  bullets: string[];
  tags: string[];
  github: string;
  live?: string;
  icon: React.ReactNode;
  bannerGradient: string;
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'systems' | 'ai' | 'fullstack'>('all');

  const projectsList: ProjectItem[] = [
    {
      id: 'dns-resolver',
      title: 'Recursive DNS Resolver with DNSSEC',
      category: 'systems',
      description: 'A fully iterative DNS resolver built from scratch to query Root → TLD → Authoritative servers over raw sockets, integrating DNSSEC validation.',
      bullets: [
        'Resolves records 40% faster than local DNS (avg 1.32s vs 3.84s).',
        'Enforces Chain of Trust via DS, DNSKEY, RRSIG using SHA-256 and RSA.',
        'Benchmarked 150+ queries to quantify cryptographic security vs latency.'
      ],
      tags: ['Python', 'dnspython', 'TCP/UDP Sockets', 'SHA-256 & RSA'],
      github: 'https://github.com/manishgoudkatta',
      icon: <Network size={22} />,
      bannerGradient: 'from-violet-600 to-indigo-900'
    },
    {
      id: 'codeguard-ai',
      title: 'CodeGuard AI — GitHub PR Reviewer',
      category: 'ai',
      description: 'An automated GitHub PR reviewer pipeline delivering AI reviews within 12 seconds of push, saving manual team code review effort.',
      bullets: [
        'Integrates FastAPI webhooks, Llama 3 via Groq API, Bandit, and Flake8.',
        'Applies a 0-100 Merge Safety Score algorithm across 12+ languages.',
        'Zero-touch automated review pipeline triggered directly on PR events.'
      ],
      tags: ['FastAPI', 'Llama 3', 'GitHub API', 'Python', 'Flake8 & Bandit'],
      github: 'https://github.com/manishgoudkatta',
      live: '#',
      icon: <Bot size={22} />,
      bannerGradient: 'from-cyan-500 to-blue-900'
    },
    {
      id: 'microservices-chat',
      title: 'Microservices Chat Application',
      category: 'fullstack',
      description: 'A highly scalable, multi-service real-time messaging application demonstrating asynchronous decoupling and event-driven architecture.',
      bullets: [
        'Decoupled User, Chat, and Mail services containerized in Docker.',
        'Uses RabbitMQ for event broker, Redis for session cache, MongoDB for store.',
        'Real-time bidirectional chat communication powered by Socket.io.'
      ],
      tags: ['Next.js', 'Node.js', 'RabbitMQ', 'Redis', 'Socket.io', 'Docker'],
      github: 'https://github.com/manishgoudkatta',
      icon: <MessageSquare size={22} />,
      bannerGradient: 'from-pink-600 to-rose-900'
    },
    {
      id: 'resume-ai',
      title: 'Resume AI',
      category: 'ai',
      description: 'An AI-driven resume helper application designed to optimize developer resumes with dynamic suggestions.',
      bullets: [
        'Built using the MERN stack with automated generation blocks.',
        'Translates plain text into structured developer-focused resume points.',
        'Optimizes syntax for automated system filters.'
      ],
      tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'OpenAI'],
      github: 'https://github.com/manishgoudkatta',
      icon: <Sparkles size={22} />,
      bannerGradient: 'from-violet-600 to-purple-950'
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projectsList 
    : projectsList.filter(p => p.category === activeFilter);

  const filterItems = [
    { label: 'All Projects', id: 'all' },
    { label: 'Systems/Networking', id: 'systems' },
    { label: 'AI / LLMs', id: 'ai' },
    { label: 'Full-Stack', id: 'fullstack' }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden reveal-on-scroll">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">My Works</span>
          <h2 className="text-4xl font-extrabold text-white mt-2 tracking-tight">Featured Projects</h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-violet-600 to-cyan-400 rounded-full mx-auto mt-4" />
        </div>

        {/* Filters */}
        <div className="flex justify-center flex-wrap gap-3 mb-16">
          {filterItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveFilter(item.id as any)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer border transition-all duration-300 ${
                activeFilter === item.id 
                  ? 'bg-violet-600 border-violet-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.3)]' 
                  : 'bg-white/3 border-white/5 text-slate-400 hover:text-white hover:bg-white/5 hover:border-white/10'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="project-card-box glass-panel p-0 flex flex-col h-full overflow-hidden group"
              >
                {/* Glowing Banner Image placeholder */}
                <div className={`h-36 bg-gradient-to-br ${project.bannerGradient} relative flex items-center justify-center`}>
                  {/* Decorative mesh */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:16px_16px] opacity-25" />
                  
                  {/* Glowing core icon */}
                  <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    {project.icon}
                  </div>
                </div>

                {/* Card Info padding */}
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  <ul className="flex flex-col gap-2 mb-6 border-l-2 border-cyan-500/30 pl-4">
                    {project.bullets.map((b, idx) => (
                      <li key={idx} className="text-slate-400 text-xs leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wide bg-white/5 border border-white/5 text-slate-400">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 border-t border-white/5 pt-5 mt-auto">
                    <a href={project.github} className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
                      Code Repo
                    </a>
                    {project.live && (
                      <a href={project.live} className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-cyan-400 transition-colors">
                        <ExternalLink size={15} /> Live Link
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
