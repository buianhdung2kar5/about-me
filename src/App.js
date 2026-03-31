    import data from './data/aboutme.json';
    import './index.css';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, ExternalLink, 
  Code2, Database, Layout, Smartphone, Globe, 
  GraduationCap, Briefcase, Heart, Dumbbell, Utensils,
  ChevronRight, Menu, X, ArrowUpRight
} from 'lucide-react';
// Import assets
import avatar from './assets/avatar.png';
import jobPortalImg from './assets/job-portal.png';
import neuReaderImg from './assets/neu-reader.png';
import eventsImg from './assets/events.png';
import badmintonImg from './assets/badminton.png';
import healthyImg from './assets/healthy.png';
// Custom Brand Icons (since they were removed in lucide-react v1.x)
const GitHub = ({ size = 24, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedIn = ({ size = 24, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Facebook = ({ size = 24, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);



const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Lifestyle', href: '#lifestyle' },
  ];

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen relative">
      <div className="bg-mesh" />

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.a 
            href="#"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold text-gradient"
          >
            {data.profile.alias}.
          </motion.a>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={`mailto:contact@${data.profile.alias.toLowerCase()}.dev`}
              className="px-5 py-2 rounded-full bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-all hover:scale-105"
            >
              Get in Touch
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass-nav overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium text-slate-300"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden section-padding">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6">
               Available for Freelance & Internships
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Crafting <span className="text-gradient">Digital Experiences</span> for the Future.
            </h1>
            <p className="text-xl text-slate-400 mb-8 max-w-xl leading-relaxed">
              {data.profile.bio}
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#projects"
                className="px-8 py-4 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-bold transition-all hover:translate-y-[-2px] flex items-center gap-2"
              >
                View My Projects <ChevronRight size={18} />
              </a>
              <div className="flex gap-4 items-center px-4">
                <a href={data.profile.socials.github} className="p-3 rounded-full glass-card hover:bg-white/10 transition-colors text-slate-400 hover:text-white">
                  <GitHub size={22} />
                </a>
                <a href={data.profile.socials.linkedin} className="p-3 rounded-full glass-card hover:bg-white/10 transition-colors text-slate-400 hover:text-white">
                  <LinkedIn size={22} />
                </a>
                <a href={data.profile.socials.facebook} className="p-3 rounded-full glass-card hover:bg-white/10 transition-colors text-slate-400 hover:text-white">
                  <Facebook size={22} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-0 bg-indigo-500/20 blur-[100px] rounded-full animate-pulse" />
            <div className="relative glass-card p-4 rounded-[2rem] overflow-hidden group">
              <img 
                src={avatar} 
                alt="Profile" 
                className="rounded-[1.5rem] w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute bottom-10 left-10 p-6 glass-card rounded-2xl border border-white/20 animate-float">
                <p className="text-sm font-medium text-indigo-300 mb-1">{data.profile.title}</p>
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-rose-400" />
                  <span className="text-xs text-slate-400 font-medium">{data.profile.location}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            <motion.div {...fadeIn} className="lg:col-span-2">
              <h2 className="text-4xl font-bold mb-8 flex items-center gap-4">
                <span className="w-12 h-[2px] bg-indigo-500"></span>
                Who is {data.profile.alias}?
              </h2>
              <div className="glass-card p-8 rounded-3xl mb-8">
                <p className="text-xl text-slate-300 italic mb-6">"{data.profile.motto}"</p>
                <p className="text-slate-400 leading-relaxed text-lg mb-8">
                  {data.experience_philosophy.approach}
                </p>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                    <h3 className="text-indigo-400 font-bold mb-2 flex items-center gap-2">
                      <GraduationCap size={20} /> Education
                    </h3>
                    <p className="text-white font-medium">{data.education.institution}</p>
                    <p className="text-sm text-slate-400">{data.education.major}</p>
                    <p className="text-xs text-indigo-400/60 mt-2 font-semibold uppercase tracking-wider">{data.education.status}</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                    <h3 className="text-emerald-400 font-bold mb-2 flex items-center gap-2">
                      <Briefcase size={20} /> Recent Stack
                    </h3>
                    <p className="text-slate-400 text-sm">Focused on {data.experience_philosophy.learning_path}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              {...fadeIn} 
              className="lg:col-span-1 glass-card p-8 rounded-3xl flex flex-col justify-center text-center relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Heart size={120} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gradient">My Interests</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {data.lifestyle_and_values.interest.map((interest) => (
                  <span key={interest} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300">
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-padding bg-slate-900/20">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Mastered <span className="text-gradient">Technologies</span></h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Blending code and creativity to deliver seamless user experiences.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Frontend', items: data.core_competencies.frontend, icon: <Layout className="text-blue-400" /> },
              { title: 'Languages', items: data.core_competencies.languages, icon: <Code2 className="text-amber-400" /> },
              { title: 'Backend & Cloud', items: data.core_competencies.backend_cloud, icon: <Database className="text-emerald-400" /> },
              { title: 'Tools', items: data.core_competencies.dev_tools, icon: <Smartphone className="text-purple-400" /> }
            ].map((category, idx) => (
              <motion.div 
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card p-8 rounded-3xl hover:border-indigo-500/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold mb-6">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span key={item} className="text-sm text-slate-400 bg-white/5 border border-white/5 px-3 py-1 rounded-md">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeIn} className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
              <p className="text-slate-400 max-w-xl">A collection of my recent work in web development and design.</p>
            </div>
            <a href={data.profile.socials.github} target="_blank" className="text-indigo-400 font-bold flex items-center gap-2 hover:translate-x-2 transition-transform">
              Explore All on GitHub <ArrowUpRight size={20} />
            </a>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {data.featured_projects.map((project, idx) => {
              const projectImages = {
                'job-portal': jobPortalImg,
                'neu-reader': neuReaderImg,
                'events-project': eventsImg,
              };
              
              return (
                <motion.div 
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="glass-card rounded-[2rem] overflow-hidden group border border-white/5 hover:border-white/20 transition-all"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={projectImages[project.id] || eventsImg} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent opacity-60" />
                    <div className="absolute top-4 right-4 flex gap-2">
                      {project.status && (
                        <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-indigo-400 border border-indigo-500/30">
                          {project.status}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex gap-2 mb-4">
                      {project.tech_stack.map((tech) => (
                        <span key={tech} className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{tech}</span>
                      ))}
                    </div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-indigo-400 transition-colors">{project.title}</h3>
                    <p className="text-slate-400 text-sm mb-6 line-clamp-3">
                      {project.description}
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                        <Briefcase size={12} /> {project.role || 'Developer'}
                      </span>
                      <button className="p-3 rounded-xl bg-white/5 group-hover:bg-indigo-500 text-white transition-colors">
                        <ExternalLink size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lifestyle & Values Section */}
      <section id="lifestyle" className="section-padding bg-slate-900/40">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Living the <span className="text-gradient">Balance</span></h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Beyond the code, I focus on discipline and health to fuel my creativity.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div {...fadeIn} className="glass-card rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row">
              <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
                <img src={badmintonImg} alt="Badminton" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              <div className="md:w-1/2 p-8 flex flex-col justify-center">
                <div className="w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center mb-6">
                  <Dumbbell className="text-rose-500" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Discipline in Motion</h3>
                <p className="text-slate-400 mb-6">{data.lifestyle_and_values.fitness}</p>
                <div className="flex items-center gap-2 text-rose-500 text-sm font-bold">
                  <Heart size={16} fill="currentColor" /> Badminton Player
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeIn} className="glass-card rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row">
              <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
                <img src={healthyImg} alt="Healthy Food" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              <div className="md:w-1/2 p-8 flex flex-col justify-center">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6">
                  <Utensils className="text-emerald-500" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Mental Fuel</h3>
                <p className="text-slate-400 mb-6">{data.lifestyle_and_values.content_creation}</p>
                <div className="flex items-center gap-2 text-emerald-500 text-sm font-bold">
                  <Globe size={16} /> Community Impact
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 relative bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <a href="#" className="text-2xl font-bold text-gradient mb-2 block">{data.profile.alias}.</a>
              <p className="text-sm text-slate-500">Built with React, Tailwind & Passion.</p>
            </div>
            
            <div className="flex gap-8">
              {navLinks.map(link => (
                <a key={link.name} href={link.href} className="text-slate-500 hover:text-white transition-colors text-sm font-medium">
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex gap-4">
              <a href={data.profile.socials.github} className="text-slate-500 hover:text-white transition-colors"><GitHub size={20} /></a>
              <a href={data.profile.socials.linkedin} className="text-slate-500 hover:text-white transition-colors"><LinkedIn size={20} /></a>
              <a href={data.profile.socials.facebook} className="text-slate-500 hover:text-white transition-colors"><Facebook size={20} /></a>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/5 text-center">
            <p className="text-xs text-slate-600 uppercase tracking-[0.2em]">
              © {new Date().getFullYear()} {data.profile.name}. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
