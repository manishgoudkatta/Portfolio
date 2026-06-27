interface AchievementItem {
  icon: string;
  title: string;
  description: string;
  colorBorder: string;
}

export function Achievements() {
  const achievementsList: AchievementItem[] = [
    {
      icon: '🏆',
      title: 'LeetCode 780+',
      description: 'Solved 780+ questions in C++ spanning Arrays, Trees, Graphs, and Dynamic Programming.',
      colorBorder: 'hover:border-violet-500/20 hover:shadow-[0_10px_20px_rgba(139,92,246,0.05)]'
    },
    {
      icon: '🥇',
      title: 'Hackathon Winner',
      description: 'Won 1st place in the college hackathon (Navsan) by engineering a functional prototype under strict time limits.',
      colorBorder: 'hover:border-pink-500/20 hover:shadow-[0_10px_20px_rgba(236,72,153,0.05)]'
    },
    {
      icon: '🚀',
      title: 'EAMCET Rank 2,863',
      description: 'Ranked in the top 1.5% out of over 200,000+ candidates statewide.',
      colorBorder: 'hover:border-cyan-500/20 hover:shadow-[0_10px_20px_rgba(6,182,212,0.05)]'
    },
    {
      icon: '☁️',
      title: 'AWS Arch Virtual Exp',
      description: 'Completed AWS APAC Solutions Architecture Virtual Experience designing multi-tier scalable workloads.',
      colorBorder: 'hover:border-violet-500/20 hover:shadow-[0_10px_20px_rgba(139,92,246,0.05)]'
    }
  ];

  return (
    <section id="achievements" className="py-24 relative overflow-hidden reveal-on-scroll">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Highlights</span>
          <h2 className="text-4xl font-extrabold text-white mt-2 tracking-tight">Achievements</h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-violet-600 to-cyan-400 rounded-full mx-auto mt-4" />
        </div>

        {/* Content list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievementsList.map((ach, index) => (
            <div key={index} className={`glass-panel text-center flex flex-col items-center p-6 ${ach.colorBorder} transition-all`}>
              <div className="w-16 h-16 rounded-2xl bg-white/2 border border-white/5 flex items-center justify-center text-3xl mb-6 shadow-md transition-all duration-300">
                {ach.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{ach.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{ach.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
