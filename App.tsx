
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mic, 
  FileText, 
  BookOpen, 
  Headphones, 
  ArrowRight, 
  Star,
  Menu,
  X,
  Play,
  Calculator,
  Trophy,
  Zap,
  Target,
  Pause,
  Quote,
  Sparkles,
  Globe,
  CheckCircle2,
  Waves,
  ZapIcon,
  ArrowUpRight,
  Mail,
  MessageSquare,
  Send,
  MapPin,
  Phone
} from 'lucide-react';

// --- Loading Component ---

const LoadingScreen: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const words = ["Speaking", "Writing", "Reading", "Listening", "Band 9.0"];
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);
          return 100;
        }
        return oldProgress + 1;
      });
    }, 25);

    const wordTimer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 400);

    return () => {
      clearInterval(timer);
      clearInterval(wordTimer);
    };
  }, []);

  return (
    <motion.div
      exit={{ y: '-100%' }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] bg-slate-900 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] aspect-square border border-white/10 rounded-full animate-[ping_10s_linear_infinite]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square border border-white/5 rounded-full animate-[ping_15s_linear_infinite_reverse]" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-16 h-16 bg-violet-600 rounded-2xl flex items-center justify-center mb-12 shadow-2xl shadow-violet-600/40"
        >
          <span className="text-white font-black text-3xl">I</span>
        </motion.div>

        <div className="h-20 flex flex-col items-center justify-center overflow-hidden mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={wordIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-white text-4xl md:text-5xl font-black tracking-tighter"
            >
              {words[wordIndex]}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="w-64 h-px bg-white/10 relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-violet-600"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="mt-4 flex flex-col items-center gap-2">
          <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em]">Optimizing Curriculum</span>
          <span className="text-white/50 font-black text-sm tabular-nums">{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
};

// --- Sub-components ---

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-xl border-b border-slate-100 py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ rotate: 180 }}
            className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center shadow-2xl"
          >
            <span className="text-white font-black text-2xl">I</span>
          </motion.div>
          <span className="text-2xl font-black tracking-tighter text-slate-900">IELTS-PRO</span>
        </div>

        <div className="hidden lg:flex items-center gap-12 text-[13px] font-black text-slate-400 uppercase tracking-widest">
          <a href="#" className="hover:text-violet-600 transition-colors">Curriculum</a>
          <a href="#" className="hover:text-violet-600 transition-colors">Simulators</a>
          <a href="#" className="hover:text-violet-600 transition-colors">Success</a>
          <a href="#" className="hover:text-violet-600 transition-colors">Enterprise</a>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button className="text-slate-900 font-black text-sm uppercase tracking-widest hover:text-violet-600 transition-colors">Login</button>
          <button className="bg-violet-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-violet-500/40 hover:scale-105 transition-all hover:bg-violet-700 active:scale-95">
            Get Started
          </button>
        </div>

        <button className="lg:hidden p-2 text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-8 flex flex-col gap-8 lg:hidden shadow-2xl"
          >
            <a href="#" className="text-2xl font-black text-slate-900">Curriculum</a>
            <a href="#" className="text-2xl font-black text-slate-900">Simulators</a>
            <a href="#" className="text-2xl font-black text-slate-900">Success</a>
            <button className="w-full bg-violet-600 text-white py-5 rounded-2xl font-black text-lg">Book Free Trial</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[100vh] lg:min-h-[110vh] flex items-center pt-32 pb-20 px-6 md:px-12 overflow-hidden bg-white">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] right-[-5%] w-[1000px] h-[1000px] bg-violet-100/40 rounded-full blur-[160px]"
        />
        <motion.div 
          animate={{ x: [0, -40, 0], y: [0, -60, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[-15%] left-[-5%] w-[800px] h-[800px] bg-orange-100/40 rounded-full blur-[140px]"
        />
      </div>

      <div className="max-w-[1440px] mx-auto w-full grid lg:grid-cols-12 gap-16 items-center relative z-10">
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 1 }}
          >
            <div className="inline-flex items-center gap-3 bg-slate-900/5 backdrop-blur-md px-6 py-3 rounded-full mb-8 border border-slate-900/10">
              <Sparkles className="text-orange-500" size={16} />
              <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">Top Rated by 12,000+ Students</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl xl:text-9xl font-black leading-[0.9] tracking-tighter text-slate-900 mb-8">
              Target <span className="text-violet-600">Band 9.</span><br />
              <span className="relative inline-block mt-4">
                Redefine
                <motion.span 
                  className="absolute bottom-4 left-0 w-full h-4 bg-orange-400/20 -z-10"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.8, duration: 0.8 }}
                />
              </span> Possible.
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed max-w-2xl">
              Elite Cambridge-grade coaching for high achievers. We don't just teach English; we engineer your global migration success.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-wrap items-center gap-8 w-full"
          >
            <button className="group relative bg-slate-900 text-white px-14 py-7 rounded-[32px] font-black text-xl shadow-[0_40px_80px_-20px_rgba(15,23,42,0.3)] flex items-center gap-4 hover:-translate-y-2 transition-all active:scale-95 overflow-hidden">
              <span>Join the Masterclass</span>
              <ArrowRight size={28} className="group-hover:translate-x-3 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </button>
            
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 cursor-pointer transition-colors shadow-sm">
                <Play size={20} className="fill-slate-900" />
              </div>
              <div>
                <div className="text-sm font-black text-slate-900">Watch Demo</div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">3 Minutes</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="grid grid-cols-3 gap-12 pt-8 w-full max-w-xl"
          >
            <div>
              <div className="text-4xl font-black text-slate-900 tracking-tighter">0.1%</div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Error Rate</p>
            </div>
            <div>
              <div className="text-4xl font-black text-slate-900 tracking-tighter">100%</div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Satisfaction</p>
            </div>
            <div>
              <div className="text-4xl font-black text-slate-900 tracking-tighter">24h</div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Support</p>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-5 relative h-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
            className="relative z-10 w-full"
          >
            <div className="relative rounded-[120px] rounded-tl-[40px] overflow-hidden shadow-[0_80px_160px_-40px_rgba(0,0,0,0.25)] border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1470&auto=format&fit=crop" 
                className="w-full aspect-[3/4] object-cover scale-105 hover:scale-100 transition-transform duration-[3s]" 
                alt="Elite Education" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              
              <div className="absolute bottom-12 left-12 right-12 bg-white/10 backdrop-blur-2xl border border-white/20 p-8 rounded-[48px]">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} className="text-orange-400 fill-current" />)}
                  </div>
                  <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">Global Review</span>
                </div>
                <p className="text-white text-lg font-black leading-tight italic">
                  "The most sophisticated IELTS curriculum I've encountered."
                </p>
              </div>
            </div>

            <motion.div 
              animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 bg-white p-6 rounded-[32px] shadow-2xl border border-slate-50 flex items-center gap-5 z-20"
            >
              <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600">
                <Globe size={28} />
              </div>
              <div>
                <div className="text-sm font-black text-slate-900 leading-none">University Verified</div>
                <div className="text-[10px] font-bold text-slate-400 mt-1">Ivy League Standard</div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0], x: [0, -15, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-1/2 -left-20 bg-slate-900 p-8 rounded-[40px] shadow-2xl z-20 max-w-[200px]"
            >
              <Trophy className="text-orange-400 mb-4" size={32} />
              <div className="text-3xl font-black text-white leading-none">8.5</div>
              <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-2">Average Alumni Band</div>
            </motion.div>
          </motion.div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] aspect-square border-2 border-slate-100 rounded-full -z-10" />
        </div>
      </div>
    </section>
  );
};

const PillarsSection: React.FC = () => {
  const pillars = [
    {
      title: "Speaking",
      subtitle: "The Fluency Lab",
      icon: <Mic />,
      color: "from-[#F24E79] to-[#E53265]", 
      features: ["Native Accent Mocking", "1-on-1 Persona Coaching", "Real-time AI Correction"],
      delay: 0.1,
      isPrimary: true
    },
    {
      title: "Writing",
      subtitle: "Logic & Cohesion",
      icon: <FileText />,
      color: "from-white to-slate-50",
      features: ["Task 1 Graph Decoding", "Essay Blueprinting", "Vocabulary Enrichment"],
      delay: 0.2
    },
    {
      title: "Reading",
      subtitle: "Critical Insight",
      icon: <BookOpen />,
      color: "from-white to-slate-50",
      features: ["Skimming Strategies", "Keyword Recognition", "Scientific Text Analysis"],
      delay: 0.3
    },
    {
      title: "Listening",
      subtitle: "Aural Precision",
      icon: <Headphones />,
      color: "from-white to-slate-50",
      features: ["Multi-Accent Mastery", "Speed Variation Drills", "Predictive Listening"],
      delay: 0.4
    }
  ];

  return (
    <section className="py-40 px-6 md:px-12 bg-[#FDFDFD] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-24 gap-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-violet-600 font-black text-xs uppercase tracking-[0.4em] mb-6"
            >
              <Waves size={16} /> The Core Curriculum
            </motion.div>
            <h2 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter">
              Master Every <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-blue-600">IELTS Pillar.</span>
            </h2>
          </div>
          <p className="text-xl text-slate-500 font-medium max-w-sm leading-relaxed border-l-4 border-violet-100 pl-8 mb-4">
            Four specialized training zones engineered to isolate weaknesses and transform them into Band 9.0 strengths.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: pillar.delay, duration: 0.6 }}
              className={`group relative min-h-[580px] rounded-[64px] p-10 flex flex-col overflow-hidden transition-all duration-500 ${
                pillar.isPrimary 
                ? `bg-gradient-to-b ${pillar.color} text-white shadow-[0_32px_64px_-16px_rgba(242,78,121,0.3)]` 
                : 'bg-white border border-slate-100/60 shadow-[0_20px_40px_rgba(0,0,0,0.02)]'
              }`}
            >
              <div className="flex-1 flex flex-col">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-10 shadow-lg ${
                  pillar.isPrimary ? 'bg-white text-violet-600' : 'bg-white border border-slate-100 text-slate-900'
                }`}>
                  {React.cloneElement(pillar.icon as React.ReactElement, { size: 28 })}
                </div>
                
                <div className="space-y-2 mb-12">
                  <div className={`text-[10px] font-black uppercase tracking-[0.2em] ${
                    pillar.isPrimary ? 'text-white/60' : 'text-slate-400'
                  }`}>
                    {pillar.subtitle}
                  </div>
                  <h3 className={`text-4xl font-black tracking-tighter ${
                    pillar.isPrimary ? 'text-white' : 'text-slate-900'
                  }`}>
                    {pillar.title}
                  </h3>
                </div>

                <div className="space-y-5 flex-1">
                  {pillar.features.map((feat, i) => (
                    <motion.div 
                      key={i} 
                      className={`flex items-center gap-3 font-bold text-sm ${
                        pillar.isPrimary ? 'text-white/90' : 'text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity'
                      }`}
                    >
                      <CheckCircle2 size={16} className={pillar.isPrimary ? 'text-white/40' : 'text-violet-500'} />
                      {feat}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between">
                <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${
                  pillar.isPrimary ? 'text-white' : 'text-slate-900'
                }`}>
                  Explore Zone
                </span>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                  pillar.isPrimary 
                  ? 'bg-white text-slate-900 group-hover:rotate-45' 
                  : 'bg-slate-50 border border-slate-100 text-slate-900 group-hover:bg-slate-900 group-hover:text-white group-hover:rotate-45'
                }`}>
                  {pillar.isPrimary ? <ArrowUpRight size={20} /> : <ArrowRight size={20} />}
                </div>
              </div>

              {pillar.isPrimary && (
                <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ReviewsSection: React.FC = () => {
  const reviews = [
    { name: "Rahul Sharma", score: "8.5", comment: "The writing simulator is leagues ahead of anything else. My score jumped from 6.5 to 8.5 in just 3 weeks.", avatar: "https://picsum.photos/seed/rahul/100/100" },
    { name: "Li Wei", score: "9.0", comment: "Incredible attention to detail. The native accent coaching helped me secure a perfect 9 in speaking.", avatar: "https://picsum.photos/seed/li/100/100" },
    { name: "Elena Petrova", score: "8.0", comment: "The structure and strategy sessions were life-changing. Very highly recommended.", avatar: "https://picsum.photos/seed/elena/100/100" },
    { name: "Ahmed Khan", score: "8.5", comment: "Elite material and elite teachers. If you're serious about migration, this is the only choice.", avatar: "https://picsum.photos/seed/ahmed/100/100" },
  ];

  return (
    <section className="py-40 bg-slate-900 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 text-violet-400 font-black text-xs uppercase tracking-[0.4em] mb-6"
        >
          <Quote size={16} /> Voices of Victory
        </motion.div>
        <h2 className="text-5xl md:text-7xl font-black text-white leading-none tracking-tighter">
          Success is a <span className="text-violet-500">Language.</span>
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-8 max-w-7xl mx-auto px-6">
        {reviews.map((rev, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="w-full md:w-[calc(50%-1rem)] bg-white/5 backdrop-blur-3xl border border-white/10 p-10 rounded-[48px] relative group hover:bg-white/10 transition-all"
          >
            <div className="absolute top-10 right-10 text-violet-500">
              <Star size={24} className="fill-current" />
            </div>
            <div className="flex items-center gap-6 mb-8">
              <img src={rev.avatar} className="w-16 h-16 rounded-2xl border-2 border-white/20" alt={rev.name} />
              <div>
                <div className="text-white font-black text-xl">{rev.name}</div>
                <div className="text-violet-400 font-bold text-sm uppercase tracking-widest">Band {rev.score} Alumnus</div>
              </div>
            </div>
            <p className="text-white/70 text-lg font-medium leading-relaxed italic">
              "{rev.comment}"
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const ContactSection: React.FC = () => {
  return (
    <section className="py-40 px-6 md:px-12 bg-white relative">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-violet-600 font-black text-xs uppercase tracking-[0.4em] mb-6"
          >
            <Mail size={16} /> Connect with Experts
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 leading-none tracking-tighter mb-10">
            Start Your <br />
            <span className="text-violet-600">Transformation.</span>
          </h2>
          <p className="text-xl text-slate-500 font-medium leading-relaxed mb-12 max-w-md">
            Have questions about our curriculum or custom simulation plans? Our team of academic advisors is ready to assist.
          </p>

          <div className="space-y-8">
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-violet-600 group-hover:text-white transition-all">
                <MapPin size={24} />
              </div>
              <div>
                <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Office</div>
                <div className="text-lg font-black text-slate-900">Mayfair, London UK</div>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-violet-600 group-hover:text-white transition-all">
                <Phone size={24} />
              </div>
              <div>
                <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Direct Line</div>
                <div className="text-lg font-black text-slate-900">+44 (0) 20 7946 0958</div>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-violet-600 group-hover:text-white transition-all">
                <Globe size={24} />
              </div>
              <div>
                <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Hours</div>
                <div className="text-lg font-black text-slate-900">Mon - Fri: 09:00 - 18:00</div>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-slate-50 rounded-[64px] p-12 md:p-16 border border-slate-100 shadow-2xl shadow-slate-200/50"
        >
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-4">Full Name</label>
                <input type="text" className="w-full bg-white border border-slate-200 rounded-[24px] px-8 py-5 focus:outline-none focus:border-violet-600 transition-colors font-bold text-slate-900" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-4">Email Address</label>
                <input type="email" className="w-full bg-white border border-slate-200 rounded-[24px] px-8 py-5 focus:outline-none focus:border-violet-600 transition-colors font-bold text-slate-900" placeholder="john@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-4">Your Inquiry</label>
              <textarea rows={4} className="w-full bg-white border border-slate-200 rounded-[32px] px-8 py-5 focus:outline-none focus:border-violet-600 transition-colors font-bold text-slate-900 resize-none" placeholder="How can we help you achieve your goals?"></textarea>
            </div>
            <button className="w-full bg-slate-900 text-white py-6 rounded-[28px] font-black text-lg flex items-center justify-center gap-4 hover:bg-violet-600 transition-all shadow-xl shadow-slate-900/10">
              Send Message <Send size={20} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const VideoShowcase: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-32 px-6 md:px-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-tr from-violet-100 to-orange-50 rounded-[48px] blur-2xl opacity-50 group-hover:opacity-80 transition-opacity" />
              
              <div className="relative rounded-[40px] overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.2)] bg-slate-900">
                {!isPlaying ? (
                  <div className="relative aspect-video flex items-center justify-center">
                    <img 
                      src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1470&auto=format&fit=crop" 
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000"
                      alt="Student Success"
                    />
                    <button 
                      onClick={() => setIsPlaying(true)}
                      className="relative z-10 w-24 h-24 bg-white rounded-full flex items-center justify-center text-violet-600 shadow-2xl hover:scale-110 active:scale-95 transition-all"
                    >
                      <Play size={32} className="ml-1 fill-current" />
                    </button>
                  </div>
                ) : (
                  <div className="aspect-video bg-black flex items-center justify-center">
                    <div className="text-white text-center p-8">
                      <Play size={48} className="mx-auto mb-4 opacity-20" />
                      <p className="font-bold tracking-widest text-sm uppercase opacity-50">Streaming Success Masterclass...</p>
                      <button onClick={() => setIsPlaying(false)} className="mt-8 text-xs underline opacity-50 hover:opacity-100">Close Player</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-2 rounded-full mb-6 font-bold text-xs uppercase tracking-widest">
              <Play size={14} className="fill-current" /> Success Masterclass
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-8 leading-tight tracking-tighter">
              Witness the <span className="text-orange-500">Pro</span> Difference.
            </h2>
            <p className="text-xl text-slate-500 font-medium leading-relaxed mb-10">
              Don't just take our word for it. Watch how Sarah mastered the Speaking module and overcame her test anxiety in just 3 weeks.
            </p>
            
            <div className="space-y-6">
              {[
                { t: 'Live Coaching Snippets', d: 'Real sessions, real feedback.' },
                { t: 'Band 9.0 Templates', d: 'Proven structures that work.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={24} className="text-violet-600" />
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900">{item.t}</h4>
                    <p className="text-slate-500 text-sm font-medium">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-12 group flex items-center gap-4 text-violet-600 font-black text-lg">
              Explore More Stories
              <div className="w-10 h-10 rounded-full border-2 border-violet-100 flex items-center justify-center group-hover:bg-violet-600 group-hover:text-white transition-all">
                <ArrowRight size={18} />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const BandScoreSimulator: React.FC = () => {
  const [scores, setScores] = useState({ L: 6.5, R: 6.5, W: 6.0, S: 6.0 });
  const overall = ((scores.L + scores.R + scores.W + scores.S) / 4).toFixed(1);

  const updateScore = (key: keyof typeof scores, val: number) => {
    setScores(prev => ({ ...prev, [key]: val }));
  };

  const Sliders = [
    { label: 'Listening', key: 'L' as const, color: 'accent-pink-500' },
    { label: 'Reading', key: 'R' as const, color: 'accent-cyan-500' },
    { label: 'Writing', key: 'W' as const, color: 'accent-violet-500' },
    { label: 'Speaking', key: 'S' as const, color: 'accent-orange-500' },
  ];

  return (
    <section className="py-32 px-6 md:px-12 bg-white relative">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
        <div className="flex-1">
          <div className="inline-flex items-center gap-2 bg-violet-50 text-violet-600 px-4 py-2 rounded-full mb-6 font-bold text-xs uppercase tracking-widest">
            <Calculator size={14} /> Interactive Simulator
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-8 leading-tight">
            Calculate your <span className="text-violet-600">Potential.</span>
          </h2>
          <p className="text-xl text-slate-500 font-medium leading-relaxed mb-12">
            Use our proprietary Band Simulator to see how slight improvements in specific modules can skyrocket your overall score.
          </p>
          
          <div className="space-y-8 max-w-md">
            {Sliders.map((s) => (
              <div key={s.key} className="space-y-2">
                <div className="flex justify-between font-bold text-slate-700">
                  <span>{s.label}</span>
                  <span className="text-violet-600">{scores[s.key]}</span>
                </div>
                <input 
                  type="range" min="1" max="9" step="0.5" 
                  value={scores[s.key]} 
                  onChange={(e) => updateScore(s.key, parseFloat(e.target.value))}
                  className={`w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer ${s.color}`}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 w-full relative">
          <motion.div 
            layout
            className="bg-slate-900 rounded-[64px] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-violet-900/20"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.3),transparent)]" />
            <div className="relative z-10">
              <div className="text-slate-400 font-black uppercase tracking-[0.3em] mb-4 text-sm">Overall Band Score</div>
              <motion.div 
                key={overall}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-[120px] md:text-[160px] font-black text-white leading-none tracking-tighter"
              >
                {overall}
              </motion.div>
              <div className="mt-8 flex flex-col items-center">
                <div className="px-8 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-white font-bold inline-flex items-center gap-2">
                  <Zap size={18} className="text-yellow-400 fill-current" />
                  Your Score is "Very Good"
                </div>
                <button className="mt-12 w-full bg-violet-600 text-white py-5 rounded-3xl font-black text-xl hover:bg-violet-500 transition-all shadow-xl shadow-violet-600/30">
                  Unlock Band 8.5 Now
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SuccessPath: React.FC = () => {
  const steps = [
    { title: 'Diagnosis', desc: 'Identify core weaknesses in 45 mins.', icon: <Target className="text-pink-500" /> },
    { title: 'Strategy', desc: 'Tailored roadmaps for Band 8.0+.', icon: <Zap className="text-violet-500" /> },
    { title: 'Drill', desc: 'Unlimited AI-powered mock tests.', icon: <Play className="text-cyan-500" /> },
    { title: 'Conquer', desc: 'Expert feedback within 24 hours.', icon: <Trophy className="text-orange-500" /> },
  ];

  return (
    <section className="py-32 px-6 md:px-12 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter">Your Path to <span className="text-violet-600">Victory.</span></h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">A streamlined 4-step framework designed to eliminate guesswork and maximize results.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-12 relative">
          <div className="absolute top-1/4 left-0 w-full h-1 bg-slate-200 hidden md:block -z-0" />
          
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="relative z-10 group"
            >
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-xl mb-8 group-hover:scale-110 group-hover:-rotate-6 transition-all border border-slate-100">
                {React.cloneElement(step.icon as React.ReactElement, { size: 32 })}
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{step.title}</h3>
              <p className="text-slate-500 font-medium leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen selection:bg-violet-200 selection:text-violet-900 flex flex-col font-['Plus_Jakarta_Sans']">
      <AnimatePresence>
        {loading && <LoadingScreen />}
      </AnimatePresence>

      <Navbar />
      <HeroSection />
      <VideoShowcase />
      <BandScoreSimulator />
      <SuccessPath />
      <PillarsSection />
      <ReviewsSection />
      <ContactSection />

      <section className="py-32 px-6 md:px-12 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="bg-slate-900 rounded-[64px] p-12 md:p-24 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-16">
            <div className="text-center lg:text-left relative z-10 max-w-xl">
              <h2 className="text-5xl md:text-6xl font-black text-white mb-8 leading-tight tracking-tighter">Ready to secure your global future?</h2>
              <button className="bg-white text-slate-900 px-12 py-6 rounded-3xl font-black text-xl hover:scale-105 transition-all shadow-2xl">Get Started Now</button>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex flex-col items-center gap-6">
            <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center shadow-xl">
              <span className="text-white font-black text-2xl">I</span>
            </div>
            <span className="text-3xl font-black tracking-tighter text-slate-900">IELTS-PRO</span>
            <div className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em] mt-8">
              © 2024 IELTS Pro Masterclass. Elite Migration Engineering.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
