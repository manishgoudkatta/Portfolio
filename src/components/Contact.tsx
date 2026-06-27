import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackStatus, setFeedbackStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedbackStatus('idle');

    // Construct mailto link with form details
    const mailtoUrl = `mailto:manishgoud796@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    setTimeout(() => {
      window.location.href = mailtoUrl;
      setIsSubmitting(false);
      setFeedbackStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });

      setTimeout(() => {
        setFeedbackStatus('idle');
      }, 6000);
    }, 1000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden reveal-on-scroll">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Get In Touch</span>
          <h2 className="text-4xl font-extrabold text-white mt-2 tracking-tight">Contact Me</h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-violet-600 to-cyan-400 rounded-full mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Info cards (Left column) */}
          <div className="lg:col-span-5 flex flex-col justify-between glass-panel p-8 hover:border-violet-500/10 hover:shadow-2xl transition-all">
            <div>
              <h3 className="text-xl font-bold text-white mb-3">Let's talk about projects, internship opportunities, or code!</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                I am open to SDE internships, full-time engineering roles, or systems programming projects. Feel free to reach out.
              </p>

              <div className="flex flex-col gap-6">
                <a href="mailto:manishgoud796@gmail.com" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white/3 border border-white/5 text-cyan-400 flex items-center justify-center group-hover:bg-violet-600 group-hover:text-white group-hover:border-violet-600 transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.2)] shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-slate-500 font-bold">Email Address</span>
                    <span className="block text-sm font-semibold text-white group-hover:text-cyan-400 transition-colors">manishgoud796@gmail.com</span>
                  </div>
                </a>

                <a href="tel:+918247560127" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white/3 border border-white/5 text-cyan-400 flex items-center justify-center group-hover:bg-violet-600 group-hover:text-white group-hover:border-violet-600 transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.2)] shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-slate-500 font-bold">Phone Number</span>
                    <span className="block text-sm font-semibold text-white group-hover:text-cyan-400 transition-colors">+91 82475 60127</span>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/3 border border-white/5 text-cyan-400 flex items-center justify-center shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-slate-500 font-bold">Current Location</span>
                    <span className="block text-sm font-semibold text-white">Hyderabad, India</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
              <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-4">Social Profiles</h4>
              <div className="flex flex-wrap gap-3">
                {/* GitHub */}
                <a href="https://github.com/manishgoudkatta" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/2 border border-white/5 text-xs font-semibold text-slate-300 hover:text-white hover:border-violet-500/30 hover:bg-violet-500/10 transition-all">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
                  GitHub
                </a>
                {/* LinkedIn */}
                <a href="https://www.linkedin.com/in/katta-manish-goud-81b363322/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/2 border border-white/5 text-xs font-semibold text-slate-300 hover:text-white hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  LinkedIn
                </a>
                {/* LeetCode */}
                <a href="https://leetcode.com/u/kattamanishgoud/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/2 border border-white/5 text-xs font-semibold text-slate-300 hover:text-white hover:border-pink-500/30 hover:bg-pink-500/10 transition-all">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4"></path><path d="m6 8-4 4 4 4"></path><path d="m14.5 4-5 16"></path></svg>
                  LeetCode
                </a>
              </div>
            </div>
          </div>

          {/* Submission Form (Right column) */}
          <div className="lg:col-span-7 glass-panel p-8 hover:border-violet-500/10 hover:shadow-2xl transition-all">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-300">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    required
                    className="w-full bg-white/3 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:outline-none focus:border-cyan-400 focus:bg-white/5 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-semibold text-slate-300">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    required
                    className="w-full bg-white/3 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:outline-none focus:border-cyan-400 focus:bg-white/5 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-sm font-semibold text-slate-300">Subject</label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Collaboration / Job Opportunity"
                  required
                  className="w-full bg-white/3 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:outline-none focus:border-cyan-400 focus:bg-white/5 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-semibold text-slate-300">Your Message</label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Hey Manish, I would like to discuss..."
                  required
                  className="w-full bg-white/3 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:outline-none focus:border-cyan-400 focus:bg-white/5 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting} 
                className="flex items-center justify-center gap-2.5 px-8 py-4 w-full sm:w-auto rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-bold text-sm tracking-wider shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer self-start"
              >
                {isSubmitting ? (
                  <>
                    <span>Sending...</span>
                    <span className="spinner-icon-animate" />
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} />
                  </>
                )}
              </button>

              {feedbackStatus === 'success' && (
                <div className="text-emerald-400 font-bold text-center text-sm mt-2">
                  Thank you! Your message has been sent successfully.
                </div>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
