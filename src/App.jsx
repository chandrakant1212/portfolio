import { useState, useEffect, useRef } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, useInView, AnimatePresence } from 'motion/react';
import { SpiralAnimation } from '@/components/ui/spiral-animation';
import { LiquidGlassCard } from '@/components/ui/liquid-glass';
import ScrollBaseAnimation from '@/components/ui/scroll-text-marquee';
import {
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  ArrowRight,
  MapPin,
  Calendar,
  BookmarkIcon,
  FileText,
  Trophy,
  Globe,
  Star,
  Award,
  Users,
} from 'lucide-react';


/* ───────── scroll-triggered fade with blur ───────── */
const FadeIn = ({ children, delay = 0, className = '', y = 30 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ───────── tech icon registry ───────── */
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const TECH = {
  'Python':               { icon: 'python/python-original',         color: '#3776AB' },
  'C++':                  { icon: 'cplusplus/cplusplus-original',    color: '#00599C' },
  'JavaScript':           { icon: 'javascript/javascript-original',  color: '#F7DF1E' },
  'SQL':                  { abbr: 'SQL',  color: '#4479A1' },
  'HTML/CSS':             { icon: 'html5/html5-original',            color: '#E34F26' },
  'PyTorch':              { icon: 'pytorch/pytorch-original',        color: '#EE4C2C' },
  'Scikit-learn':         { abbr: 'Sk',   color: '#F7931E' },
  'TF-IDF':               { abbr: 'TF',   color: '#6366F1' },
  'CNNs':                 { abbr: 'CN',   color: '#8B5CF6' },
  'Transfer Learning':    { abbr: 'TL',   color: '#06B6D4' },
  'Grad-CAM':             { abbr: 'GC',   color: '#EC4899' },
  'LangChain':            { abbr: 'LC',   color: '#10B981' },
  'LLaMA-3':              { abbr: 'L3',   color: '#6366F1' },
  'Sentence Transformers':{ abbr: 'ST',   color: '#F59E0B' },
  'RAG':                  { abbr: 'RAG',  color: '#14B8A6' },
  'FastAPI':              { icon: 'fastapi/fastapi-original',        color: '#009688' },
  'Streamlit':            { icon: 'streamlit/streamlit-original',    color: '#FF4B4B' },
  'Gradio':               { abbr: 'Gr',   color: '#F97316' },
  'Hugging Face':         { abbr: 'HF',   color: '#FFD21E' },
  'Git':                  { icon: 'git/git-original',                color: '#F05032' },
  'NumPy':                { icon: 'numpy/numpy-original',            color: '#013243' },
  'Pandas':               { icon: 'pandas/pandas-original',          color: '#150458' },
  'ChromaDB':             { abbr: 'CB',   color: '#4F46E5' },
  'Node.js':              { icon: 'nodejs/nodejs-original',          color: '#339933' },
  'React.js':             { icon: 'react/react-original',            color: '#61DAFB' },
  'ResNet-18':            { abbr: 'RN',   color: '#7C3AED' },
  'Multimodal DL':        { abbr: 'MD',   color: '#0EA5E9' },
  'Random Forest':        { abbr: 'RF',   color: '#22C55E' },
  'NLP':                  { abbr: 'NLP',  color: '#8B5CF6' },
  'Multi-Agent AI':       { abbr: 'MA',   color: '#6366F1' },
  'LLM':                  { abbr: 'LLM',  color: '#A855F7' },
  'Academic Research':    { abbr: 'Ac',   color: '#059669' },
  'VS Code API':          { icon: 'vscode/vscode-original',         color: '#007ACC' },
  'Web Scraping':         { abbr: 'WS',   color: '#E11D48' },
  'Neuromorphic':         { abbr: 'NM',   color: '#7C3AED' },
  'Pattern Recognition':  { abbr: 'PR',   color: '#0891B2' },
  'Research':             { abbr: 'Re',   color: '#059669' },
};

const TechBadge = ({ name, size = 'sm' }) => {
  const meta = TECH[name] || { abbr: name.slice(0, 2).toUpperCase(), color: '#64748B' };
  const isSm = size === 'sm';
  return (
    <div
      className={`${isSm ? 'w-8 h-8 p-1.5' : 'w-14 h-14 p-3'} rounded-lg flex items-center justify-center`}
      style={{
        background: meta.icon ? 'rgba(255,255,255,0.06)' : `${meta.color}20`,
        border: meta.icon ? '1px solid rgba(255,255,255,0.08)' : `1px solid ${meta.color}35`,
      }}
      title={name}
    >
      {meta.icon ? (
        <img src={`${DEVICON}/${meta.icon}.svg`} alt={name} className="w-full h-full object-contain" loading="lazy" />
      ) : (
        <span className={`${isSm ? 'text-[9px]' : 'text-xs'} font-bold tracking-tight`} style={{ color: meta.color }}>
          {meta.abbr}
        </span>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════════════════
   PORTFOLIO
   ═══════════════════════════════════════════════════════ */
export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setNavVisible(y < lastY.current || y < 80);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  /* ─── data ─── */
  const info = {
    name: 'Chandrakant Singariya',
    short: 'Chandu',
    email: 'chandrakant@ch.iitr.ac.in',
    github: 'https://github.com/chandrakant1212',
    linkedin: 'https://www.linkedin.com/in/chandrakant-singariya-8b7a852a9',
    portfolio: '#',
    resume: 'https://drive.google.com/file/d/1DG9o42hK_o6ttYwXLKX1-vQRmJC65pjc/view?usp=sharing',
    location: 'Based in India',
  };

  const nav = [
    { label: 'Home', id: 'home' },
    { label: 'Projects', id: 'projects' },
    { label: 'Leadership', id: 'leadership' },
    { label: 'Contact', id: 'contact' },
  ];

  const projects = [
    {
      title: 'Satellite Imagery-Based Property Valuation',
      role: 'ML ENGINEER',
      tags: ['PyTorch', 'ResNet-18', 'Multimodal DL', 'Grad-CAM'],
      desc: 'Fused satellite imagery and structured tabular data for real estate price prediction. Achieved R² = 0.825 vs baseline R² = 0.795.',
      github: '#',
      accent: '#8B5CF6',
      image: '/Satellite Imagery-Based Property Valuation.jpg'
    },
    {
      title: 'AutoJudge: Difficulty Predictor',
      role: 'NLP ENGINEER',
      tags: ['Python', 'Scikit-learn', 'TF-IDF', 'Random Forest', 'NLP'],
      desc: 'ML system that classifies competitive programming problems into Easy/Medium/Hard from text descriptions. 61.88% accuracy, 0.94 MAE.',
      github: '#',
      accent: '#10B981',
      image: '/AutoJudge — Difficulty Predictor (NLP).png'
    },
    {
      title: 'Mental Health Support Chatbot',
      role: 'GENAI DEVELOPER',
      tags: ['LangChain', 'LLaMA-3', 'ChromaDB', 'Gradio', 'RAG'],
      desc: 'AI chatbot combining LLM reasoning with vector-based knowledge retrieval over curated PDF sources. Deployed on Hugging Face.',
      github: '#',
      accent: '#F97316',
      image: '/Mental Health Support Chatbot.png'
    },
    {
      title: 'ScholarFlow: Research Engine',
      role: 'AI ARCHITECT',
      tags: ['Multi-Agent AI', 'LLM', 'Academic Research'],
      desc: 'Autonomous multi-agent system for academic research synthesis and contextual intelligence.',
      github: '#',
      accent: '#06B6D4',
      image: '/ScholarFlow Research Engine.png'
    },
    {
      title: 'VS Code LeetCode Debugger',
      role: 'DEVELOPER TOOLS',
      tags: ['JavaScript', 'Node.js', 'VS Code API', 'Web Scraping'],
      desc: 'Extension that auto-fetches LeetCode problems and test cases, supporting offline C++/Python debugging without submission.',
      github: '#',
      accent: '#F59E0B',
      image: '/VS Code LeetCode Debugger.png'
    },
    {
      title: 'Neuromorphic Pattern Recognition',
      role: 'RESEARCH PROJECT',
      tags: ['Neuromorphic', 'Pattern Recognition', 'Research'],
      desc: 'Research at the Centre for Nanotechnology, IIT Roorkee on adaptive pattern recognition using neuromorphic computing paradigms.',
      github: '#',
      accent: '#EC4899',
      image: '/Neuromorphic Pattern Recognition.png'
    },
  ];

  const skillGroups = [
    { label: 'Languages', items: ['Python', 'C++', 'JavaScript', 'SQL', 'HTML/CSS'] },
    { label: 'ML / DL', items: ['PyTorch', 'Scikit-learn', 'TF-IDF', 'CNNs', 'Transfer Learning', 'Grad-CAM'] },
    { label: 'NLP & LLMs', items: ['LangChain', 'LLaMA-3', 'Sentence Transformers', 'RAG'] },
    { label: 'Deployment', items: ['FastAPI', 'Streamlit', 'Gradio', 'Hugging Face'] },
    { label: 'Tools', items: ['Git', 'NumPy', 'Pandas', 'ChromaDB', 'Node.js', 'React.js'] },
  ];

  const achievements = [
    { icon: <Trophy size={16} />, text: '1st Place — MachineLearning.ai Hackathon, IIT Guwahati' },
    { icon: <Globe size={16} />, text: 'Global Rank 1087 — LeetCode Weekly Contest 468' },
    { icon: <Star size={16} />, text: 'Top 10% — MachineLearning.ai Certification, IIT Guwahati' },
    { icon: <Award size={16} />, text: 'Hacktoberfest 2025 Super Contributor — 8 PRs merged' },
    { icon: <Users size={16} />, text: 'Top 20 Teams (200+ nationwide) — Enactus Nationals 2024' },
  ];

  const leadership = [
    { role: 'Marketing & Networking Head', org: 'Enactus IIT Roorkee', period: 'Jul 2025 – Present', desc: 'Led marketing, partnerships, and outreach for student-led social ventures at IIT Roorkee. Scaled social impact initiatives with local partners.' },
    { role: 'Campus Partner', org: 'Perplexity', period: 'Aug 2025 – Oct 2025', desc: "Drove on-campus promotion for Perplexity's Comet Browser, engaging 500+ students through live demos and workshops." },
    { role: 'Senior Manager', org: "E-Summit'25, IIT Roorkee", period: 'Sep 2024 – Feb 2025', desc: "Managed marketing and promo video production for IIT Roorkee's flagship entrepreneurship summit with 2500+ participants." },
    { role: 'Cell Secretary — Photography', org: 'NSS, IIT Roorkee', period: 'Jun 2025 – Present', desc: 'Led creative direction and event photography for NSS. Documented 20+ events and managed a team of photographers.' },
  ];

  /* ═══════════════ RENDER ═══════════════ */
  return (
    <div className="min-h-screen bg-transparent text-gray-300 font-inter antialiased overflow-x-hidden selection:bg-indigo-500/20 selection:text-white">

      {/* ═══ SPIRAL BACKGROUND ═══ */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <SpiralAnimation />
      </div>

      {/* ═══ GRADIENT BACKGROUND (hero-2 style) ═══ */}
      <div className="fixed inset-0 z-[1] overflow-hidden pointer-events-none mix-blend-screen">
        <div className="flex flex-col items-end absolute -right-60 -top-10 blur-xl">
          <div className="h-[10rem] rounded-full w-[60rem] bg-gradient-to-b blur-[6rem] from-purple-600 to-sky-600"></div>
          <div className="h-[10rem] rounded-full w-[90rem] bg-gradient-to-b blur-[6rem] from-pink-900 to-yellow-400"></div>
          <div className="h-[10rem] rounded-full w-[60rem] bg-gradient-to-b blur-[6rem] from-yellow-600 to-sky-500"></div>
        </div>
      </div>

      {/* ═══ NAV ═══ */}
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: navVisible ? 0 : -80 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#020617]/80 backdrop-blur-2xl border-b border-white/[0.06] shadow-lg shadow-black/20' : ''
        }`}
      >
        <div className="max-w-[1080px] mx-auto px-6 h-14 flex items-center justify-between">
          <button onClick={() => go('home')} className="text-white text-sm font-semibold tracking-tight hover:opacity-70 transition-opacity">
            chandrakant<span className="text-indigo-400">.</span>
          </button>
          <nav className="hidden md:flex items-center gap-8">
            {nav.map((n) => (
              <button key={n.id} onClick={() => go(n.id)} className="text-[13px] text-gray-400 hover:text-white transition-colors relative group">
                {n.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </nav>
          <button className="md:hidden text-gray-400" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden border-t border-white/[0.06] bg-[#020617]/95 backdrop-blur-2xl"
            >
              <div className="px-6 py-4 space-y-3">
                {nav.map((n) => (
                  <button key={n.id} onClick={() => go(n.id)} className="block text-sm text-gray-400 hover:text-white transition-colors">
                    {n.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ─── Content wrapper: sits above fixed Vortex background ─── */}
      <div className="relative z-10">

      {/* ═══ HERO ═══ */}
      <section id="home" className="max-w-[1080px] mx-auto px-6 pt-20">
        {/* Banner */}
        <FadeIn delay={0.05}>
          <div
            className="w-full h-48 sm:h-64 md:h-72 overflow-hidden relative rounded-2xl"
            style={{
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.04) 100%)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 0 30px rgba(255,255,255,0.06), inset 0 0 30px rgba(255,255,255,0.03), 0 8px 40px rgba(0,0,0,0.4)',
            }}
          >
            <video src="/hero.mp4" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-br from-[#020617]/10 via-transparent to-[#020617]/40 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#020617] via-[#020617]/80 to-transparent z-10 pointer-events-none" />
          </div>
        </FadeIn>

        {/* Profile row */}
        <div className="relative -mt-14 sm:-mt-16 px-2 sm:px-4">
          <FadeIn delay={0.15}>
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-6">
              {/* Avatar */}
              <div className="relative shrink-0">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-[#020617] overflow-hidden shadow-2xl ring-2 ring-indigo-500/20">
                  <img src="/photo.jpg" alt="Chandrakant" className="w-full h-full object-cover" />
                </div>
                <div className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-emerald-500 border-[3px] border-[#020617] shadow-lg shadow-emerald-500/30" />
              </div>
              <div className="pb-1 flex-1">
                <span className="inline-flex items-center gap-1.5 text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/15 px-2.5 py-1 rounded-full font-medium tracking-widest uppercase mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available for Work
                </span>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Name & tagline */}
        <div className="mt-6 px-2 sm:px-4">
          <FadeIn delay={0.25}>
            <div className="flex flex-wrap items-center gap-3 mb-1">
              <h1 className="text-3xl sm:text-4xl font-playfair italic text-white leading-tight">
                {info.name}
              </h1>
              <span className="text-blue-400 mt-1">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81C14.67 2.63 13.43 1.75 12 1.75S9.33 2.63 8.66 3.94c-1.39-.46-2.9-.2-3.91.81s-1.27 2.52-.81 3.91C2.63 9.33 1.75 10.57 1.75 12s.88 2.67 2.19 3.34c-.46 1.39-.2 2.9.81 3.91s2.52 1.27 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.67-.88 3.34-2.19c1.39.46 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.29 4.71-4.17-4.17 1.42-1.42 2.75 2.75 5.67-5.67 1.42 1.42-7.09 7.09z"/></svg>
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
              <MapPin size={13} />
              <span>{info.location}</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.35}>
            <h2 className="text-[clamp(2rem,5vw,3.2rem)] leading-[1.15] tracking-tight mb-8">
              <span className="font-playfair italic text-white">Building </span>
              <span className="font-playfair font-bold italic bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Intelligent</span>
              <br />
              <span className="text-gray-300 font-light">Systems.</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.4}>
            <p className="text-[15px] text-gray-300 max-w-lg leading-relaxed mb-2">
              Currently a <span className="text-white font-medium">B.Tech Chemical Engineering</span> student at <span className="text-white font-medium italic font-playfair">IIT Roorkee.</span>
            </p>
            <p className="text-[15px] text-gray-400 max-w-lg leading-relaxed">
              Specializing in building intelligent systems with <span className="text-white">Machine Learning</span>, <span className="text-white">Deep Learning</span>, and <span className="text-white">NLP</span>. Driven by a passion for AI research and a knack for shipping production-ready solutions.
            </p>
          </FadeIn>

          {/* CTA Buttons */}
          <FadeIn delay={0.5}>
            <div className="flex flex-wrap items-center gap-3 mt-8">
              <button onClick={() => go('projects')} className="px-6 py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium hover:shadow-lg hover:shadow-indigo-500/25 hover:scale-105 transition-all duration-300">
                View Projects
              </button>
              <a href={info.resume} target="_blank" rel="noreferrer" className="px-6 py-2.5 rounded-full border border-white/[0.12] text-sm text-gray-300 hover:bg-white/[0.06] hover:border-white/[0.2] hover:text-white transition-all duration-300">
                Resume
              </a>
              <button onClick={() => go('contact')} className="px-6 py-2.5 rounded-full border border-white/[0.12] text-sm text-gray-300 hover:bg-white/[0.06] hover:border-white/[0.2] hover:text-white transition-all duration-300">
                Contact
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══ FEATURED WORKS ═══ */}
      <section id="projects" className="max-w-[1200px] mx-auto px-6 pt-32 pb-8">
        <FadeIn>
          <div className="border-t border-white/[0.06] pt-20 mb-14">
            <p className="text-[10px] text-indigo-400 uppercase tracking-[0.25em] font-medium mb-2">Curated Selection</p>
            <h2 className="text-3xl sm:text-4xl tracking-tight">
              <span className="font-playfair italic text-white">Featured </span>
              <span className="text-gray-400 font-light">Works</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <LiquidGlassCard glowIntensity="sm" shadowIntensity="sm" blurIntensity="sm" borderRadius="24px" className={`group transition-all duration-500 hover:-translate-y-2 overflow-hidden hover:shadow-[0_30px_80px_rgba(0,0,0,0.6)]`}>
                <div className="h-44 sm:h-48 relative overflow-hidden group/img">
                  {p.image ? (
                    <>
                      <img src={p.image} alt={p.title} className="absolute inset-0 w-full h-full object-cover object-top opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/90 via-[#020617]/40 to-transparent pointer-events-none" />
                    </>
                  ) : (
                    <>
                      <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${p.accent}18 0%, ${p.accent}08 50%, transparent 100%)` }} />
                      <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full blur-[60px] group-hover:blur-[50px] transition-all duration-700" style={{ background: p.accent, opacity: 0.3 }} />
                      <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full blur-[40px] group-hover:blur-[30px] transition-all duration-700" style={{ background: p.accent, opacity: 0.15 }} />
                      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGRlZnM+PHBhdHRlcm4gaWQ9ImciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIwLjAzIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCBmaWxsPSJ1cmwoI2cpIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIi8+PC9zdmc+')] opacity-60" />
                    </>
                  )}\n                </div>

                {/* Card body */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="font-playfair italic text-white text-lg leading-snug group-hover:text-gray-200 transition-colors">
                        {p.title}
                      </h3>
                      <p className="text-[11px] text-gray-500 uppercase tracking-wider mt-1">{p.role}</p>
                    </div>
                    <div className="flex gap-1.5 shrink-0 mt-1">
                      <a href={p.github} target="_blank" rel="noreferrer" className="p-1.5 rounded-lg border border-white/[0.06] text-gray-500 hover:text-white hover:border-white/[0.15] transition-all">
                        <BookmarkIcon size={13} />
                      </a>
                      <a href={p.github} target="_blank" rel="noreferrer" className="p-1.5 rounded-lg border border-white/[0.06] text-gray-500 hover:text-white hover:border-white/[0.15] transition-all">
                        <ArrowRight size={13} />
                      </a>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">{p.desc}</p>

                  {/* Tech icons */}
                  <div className="flex items-center gap-1.5 mt-4 flex-wrap">
                    {p.tags.map((t) => (
                      <TechBadge key={t} name={t} size="sm" />
                    ))}
                  </div>
                </div>
              </LiquidGlassCard>
            </FadeIn>
          ))}
        </div>

      </section>

      {/* ═══ SCROLL MARQUEE ═══ */}
      <section className="py-20 overflow-hidden">
        <ScrollBaseAnimation
          baseVelocity={-1.5}
          clasname="text-5xl sm:text-6xl md:text-7xl font-playfair italic text-white/[0.25] select-none"
        >
          Machine Learning · Deep Learning · NLP · AI Research · Computer Vision ·&nbsp;
        </ScrollBaseAnimation>
        <ScrollBaseAnimation
          baseVelocity={1.5}
          clasname="text-5xl sm:text-6xl md:text-7xl font-playfair italic text-white/[0.25] select-none mt-4"
        >
          Building Intelligent Systems · Shipping Production Solutions ·&nbsp;
        </ScrollBaseAnimation>
      </section>

      {/* ═══ ACHIEVEMENTS — horizontal ticker ═══ */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 mb-10">
          <FadeIn>
            <div className="border-t border-white/[0.06] pt-16">
              <p className="text-[10px] text-indigo-400 uppercase tracking-[0.25em] font-medium mb-2">Recognition</p>
              <h2 className="text-3xl sm:text-4xl tracking-tight">
                <span className="font-playfair italic text-white">Achievements</span>
              </h2>
            </div>
          </FadeIn>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#020617] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#020617] to-transparent z-10 pointer-events-none" />
          <div className="animate-marquee flex gap-4">
            {[...achievements, ...achievements].map((a, i) => (
              <div key={i} className={`shrink-0 flex items-center gap-2.5 px-5 py-3 bg-white/[0.04] backdrop-blur-md border border-white/[0.08] rounded-2xl whitespace-nowrap hover:bg-white/[0.07] hover:border-white/[0.12] transition-all duration-300`}>
                <span className="text-gray-400">{a.icon}</span>
                <span className="text-[13px] text-gray-300">{a.text}</span>
              </div>
            ))}
          </div>
          <div className="animate-marquee-reverse flex gap-4 mt-4">
            {[...achievements, ...achievements].reverse().map((a, i) => (
              <div key={i} className={`shrink-0 flex items-center gap-2.5 px-5 py-3 bg-white/[0.04] backdrop-blur-md border border-white/[0.08] rounded-2xl whitespace-nowrap hover:bg-white/[0.07] hover:border-white/[0.12] transition-all duration-300`}>
                <span className="text-gray-400">{a.icon}</span>
                <span className="text-[13px] text-gray-300">{a.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TECH STACK ═══ */}
      <section id="skills" className="max-w-[1200px] mx-auto px-6 py-24">
        <FadeIn>
          <div className="border-t border-white/[0.06] pt-16">
            <p className="text-[10px] text-indigo-400 uppercase tracking-[0.25em] font-medium mb-2">Arsenal &amp; Tools</p>
            <h2 className="text-3xl sm:text-4xl tracking-tight mb-3">
              <span className="font-playfair italic text-white">Tech </span>
              <span className="text-gray-400 font-light">Stack</span>
            </h2>
            <div className="w-full h-px bg-gradient-to-r from-indigo-500/20 via-white/[0.08] to-transparent mb-6" />
            <p className="text-[15px] text-gray-400 max-w-lg leading-relaxed mb-14">
              I leverage a modern ecosystem of tools, frameworks, and ML libraries to build high-performance, accessible, and scalable digital products.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
          {skillGroups.map((group, gi) => (
            <FadeIn key={gi} delay={gi * 0.06}>
              <div>
                <h3 className="text-[11px] text-gray-500 uppercase tracking-[0.2em] mb-4 font-medium">{group.label}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const meta = TECH[item] || { abbr: item.slice(0, 2).toUpperCase(), color: '#64748B' };
                    return (
                      <div
                        key={item}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.15] hover:scale-105 hover:-translate-y-0.5 transition-all duration-300 cursor-default group/skill"
                        onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 6px 20px ${meta.color}20`; }}
                        onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; }}
                      >
                        <div className="w-6 h-6 flex items-center justify-center shrink-0">
                          {meta.icon ? (
                            <img src={`${DEVICON}/${meta.icon}.svg`} alt={item} className="w-5 h-5 object-contain" loading="lazy" />
                          ) : (
                            <span className="text-[10px] font-bold tracking-tight" style={{ color: meta.color }}>{meta.abbr}</span>
                          )}
                        </div>
                        <span className="text-[12px] text-gray-400 group-hover/skill:text-gray-200 transition-colors whitespace-nowrap">
                          {item}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ═══ LEADERSHIP ═══ */}
      <section id="leadership" className="max-w-[1200px] mx-auto px-6 py-24">
        <FadeIn>
          <div className="border-t border-white/[0.06] pt-16">
            <p className="text-[10px] text-indigo-400 uppercase tracking-[0.25em] font-medium mb-2">Experience</p>
            <h2 className="text-3xl sm:text-4xl tracking-tight mb-14">
              <span className="font-playfair italic text-white">Leadership</span>
            </h2>
          </div>
        </FadeIn>

        <div className="space-y-4">
          {leadership.map((l, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <LiquidGlassCard glowIntensity="sm" shadowIntensity="sm" blurIntensity="sm" borderRadius="20px" className="p-6 group transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-[15px] font-semibold text-white group-hover:text-gray-100 transition-colors">{l.role}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{l.org}</p>
                  </div>
                  <span className="text-[11px] text-gray-400 bg-white/[0.04] border border-white/[0.08] px-3 py-1 rounded-full flex items-center gap-1.5 w-fit shrink-0">
                    <Calendar size={10} /> {l.period}
                  </span>
                </div>
                <p className="text-[13px] text-gray-400 leading-relaxed">{l.desc}</p>
              </LiquidGlassCard>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ═══ CONTACT ═══ */}
      <section id="contact" className="max-w-[1200px] mx-auto px-6 py-28">
        <FadeIn>
          <div className="border-t border-white/[0.06] pt-16">
            <p className="text-[10px] text-indigo-400 uppercase tracking-[0.25em] font-medium mb-2">Contact</p>
            <h2 className="text-3xl sm:text-5xl tracking-tight leading-tight mb-10">
              <span className="font-playfair italic text-white">Let&rsquo;s build something</span>
              <br />
              <span className="font-playfair italic text-white">extraordinary </span>
              <span className="font-instrument italic bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">together.</span>
            </h2>
          </div>
        </FadeIn>

        {/* Social pills */}
        <FadeIn delay={0.1}>
          <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-medium mb-3">Social Links</p>
          <div className="flex flex-wrap gap-2 mb-8">
            {[
              { icon: <Github size={13} />, label: 'GitHub', href: info.github },
              { icon: <Linkedin size={13} />, label: 'LinkedIn', href: info.linkedin },
              { icon: <Mail size={13} />, label: 'Email', href: `mailto:${info.email}` },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') || s.href === '#' ? '_blank' : undefined}
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[13px] text-gray-300 hover:bg-white/[0.08] hover:border-white/[0.15] hover:text-white hover:scale-105 transition-all duration-300"
              >
                {s.icon} {s.label}
              </a>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="flex flex-wrap gap-6">
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-medium mb-3">Resume</p>
              <a href={info.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-[13px] text-white hover:shadow-lg hover:shadow-indigo-500/25 hover:scale-105 transition-all duration-300">
                <FileText size={13} /> Resume
              </a>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ═══ CLOSING QUOTE ═══ */}
      <section className="max-w-[1200px] mx-auto px-6 py-20">
        <FadeIn>
          <LiquidGlassCard glowIntensity="md" shadowIntensity="md" blurIntensity="md" borderRadius="24px" className="text-center py-16 px-8">
            <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(99,102,241,0.02)_0px_1px,transparent_1px_20px)] rounded-[24px]" />
            <p className="font-playfair italic text-xl sm:text-2xl md:text-3xl text-gray-300 leading-relaxed max-w-2xl mx-auto relative">
              &ldquo;The bumblebee flies not because it ignores physics —<br />
              but because it rewrites the model.&rdquo;
            </p>
          </LiquidGlassCard>
        </FadeIn>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="max-w-[1200px] mx-auto px-6 py-10 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-[12px] text-gray-500">
          &copy; {new Date().getFullYear()} Chandrakant Singariya.
        </p>
        <p className="text-[12px] text-gray-600">
          Built with passion · IIT Roorkee
        </p>
      </footer>
      </div>{/* end content wrapper */}
    </div>
  );
}