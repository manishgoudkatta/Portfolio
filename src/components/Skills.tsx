import { useEffect, useState, useRef } from 'react';
import { Terminal, Server, Database, Cloud } from 'lucide-react';

interface SkillItem {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: SkillItem[];
}

export function Skills() {
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldAnimate(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories: SkillCategory[] = [
    {
      title: 'Languages & OOP',
      icon: <Terminal size={20} />,
      skills: [
        { name: 'C / C++', level: 95 },
        { name: 'Python', level: 90 },
        { name: 'JavaScript / TS', level: 85 },
        { name: 'Java', level: 80 }
      ]
    },
    {
      title: 'Backend Engineering',
      icon: <Server size={20} />,
      skills: [
        { name: 'Node.js / Express', level: 90 },
        { name: 'FastAPI', level: 85 },
        { name: 'Microservices / Event-Driven', level: 85 },
        { name: 'Clean Architecture & Solid', level: 80 }
      ]
    },
    {
      title: 'Databases & Cache',
      icon: <Database size={20} />,
      skills: [
        { name: 'PostgreSQL / MySQL', level: 85 },
        { name: 'MongoDB', level: 85 },
        { name: 'Redis', level: 80 }
      ]
    },
    {
      title: 'DevOps & Cloud',
      icon: <Cloud size={20} />,
      skills: [
        { name: 'Docker', level: 90 },
        { name: 'AWS (S3, Beanstalk, EC2)', level: 80 },
        { name: 'CI/CD (GitHub Actions)', level: 80 }
      ]
    }
  ];

  return (
    <section id="skills" ref={sectionRef} className="py-24 relative overflow-hidden reveal-on-scroll">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">What I Work With</span>
          <h2 className="text-4xl font-extrabold text-white mt-2 tracking-tight">Technical Skills</h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-violet-600 to-cyan-400 rounded-full mx-auto mt-4" />
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <div key={index} className="glass-panel p-6 md:p-8 hover:border-violet-500/20 hover:shadow-[0_10px_30px_rgba(139,92,246,0.05)] transition-all">
              <h3 className="text-lg font-bold text-cyan-400 mb-6 flex items-center gap-2 border-b border-white/5 pb-3">
                {category.icon}
                {category.title}
              </h3>
              <div className="flex flex-col gap-5">
                {category.skills.map((skill, sIndex) => (
                  <div key={sIndex} className="w-full">
                    <div className="flex justify-between items-center text-sm font-semibold mb-2">
                      <span className="text-slate-200">{skill.name}</span>
                      <span className="text-cyan-400">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                      <div
                        className="h-full bg-gradient-to-r from-violet-600 to-cyan-400 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.3)]"
                        style={{
                          width: shouldAnimate ? `${skill.level}%` : '0%',
                          transition: 'width 1.5s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
