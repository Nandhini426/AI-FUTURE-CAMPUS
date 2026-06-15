import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Compass, 
  MessageSquare, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle,
  Brain, 
  ShieldCheck,
  Zap
} from 'lucide-react';

const LandingPage: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex flex-col relative overflow-hidden font-sans">
      {/* Global glow effects */}
      <div className="glow-orb-primary -top-40 left-1/4"></div>
      <div className="glow-orb-secondary top-1/3 right-10"></div>
      <div className="glow-orb-accent bottom-10 left-10"></div>

      {/* Header */}
      <header className="w-full h-20 flex items-center justify-between px-6 md:px-12 glass-panel border-b border-slate-800/40 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent tracking-wide">
            CampusGPT
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-slate-100 transition-all">
            Login
          </Link>
          <Link to="/register" className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-sm shadow-neon hover:shadow-lg transition-all flex items-center gap-1.5">
            Get Started <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1 max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32 flex flex-col items-center text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/60 border border-slate-700/60 text-xs font-semibold text-blue-400 mb-8"
        >
          <Brain className="w-4 h-4 text-cyan-400 animate-pulse" />
          Next-Gen AI-Powered Career Guidance
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-7xl font-extrabold tracking-tight leading-none mb-6"
        >
          Discover Your Ideal Career <br />
          Through <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">AI & IKIGAI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-lg md:text-xl text-slate-400 max-w-3xl mb-12 font-light"
        >
          Overcome student stress and career confusion. Identify skill gaps, design step-by-step roadmaps, and chat with your empathetic AI career coach—CampusGPT.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link to="/register" className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 font-bold text-base shadow-neonPurple hover:scale-105 transition-all flex items-center justify-center gap-2">
            Get Started Free <ArrowRight className="w-5 h-5" />
          </Link>
          <a href="#features" className="px-8 py-4 rounded-xl bg-slate-800/80 border border-slate-700/60 hover:bg-slate-700/60 font-semibold text-base transition-all flex items-center justify-center">
            Learn More
          </a>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="w-full bg-slate-900/60 border-y border-slate-800/50 py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="text-3xl md:text-5xl font-black text-blue-400 mb-2">94%</h3>
            <p className="text-xs md:text-sm text-slate-400 uppercase tracking-wider">Clarity Improvement</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-5xl font-black text-violet-400 mb-2">10k+</h3>
            <p className="text-xs md:text-sm text-slate-400 uppercase tracking-wider">Assessments Run</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-5xl font-black text-cyan-400 mb-2">1.5M+</h3>
            <p className="text-xs md:text-sm text-slate-400 uppercase tracking-wider">Skills Analyzed</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-5xl font-black text-rose-400 mb-2">0%</h3>
            <p className="text-xs md:text-sm text-slate-400 uppercase tracking-wider">Career Stress</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-6 md:px-12 py-24 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Core Ecosystem</h2>
          <p className="text-slate-400 max-w-xl mx-auto font-light">
            Everything you need to step forward into your career with absolute confidence.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          <motion.div variants={itemVariants} className="glass-panel p-8 rounded-2xl hover:border-blue-500/50 hover:shadow-neon transition-all flex flex-col gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500 flex items-center justify-center text-blue-400 shadow-neon">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">IKIGAI Framework</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Unpack what you love, what you are good at, what the world needs, and what can sustain you, mapping a path of authentic balance.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-panel p-8 rounded-2xl hover:border-violet-500/50 hover:shadow-neonPurple transition-all flex flex-col gap-4">
            <div className="w-12 h-12 rounded-xl bg-violet-600/10 border border-violet-500 flex items-center justify-center text-violet-400 shadow-neonPurple">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">CampusGPT Coach</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Ask questions, discuss career choices, and receive tailored advice. Detects career anxiety and offers gentle, step-by-step reassurance.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-panel p-8 rounded-2xl hover:border-cyan-500/50 hover:shadow-neon transition-all flex flex-col gap-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-600/10 border border-cyan-500 flex items-center justify-center text-cyan-400 shadow-neon">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">Skill Gap Analysis</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Compare your current skills with industry standards. View progress, locate required competencies, and access curated guides.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* How it Works Section */}
      <section className="w-full bg-slate-900/40 border-t border-slate-800/30 py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">The Journey</h2>
            <p className="text-slate-400 max-w-xl mx-auto font-light">
              Four steps from confusion to career clarity.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700/80 flex items-center justify-center font-bold text-xl mb-4 relative z-10">1</div>
              <h4 className="font-bold text-lg mb-2">Create Profile</h4>
              <p className="text-xs text-slate-400 max-w-xs">Register your account as a student and log in securely.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700/80 flex items-center justify-center font-bold text-xl mb-4 relative z-10">2</div>
              <h4 className="font-bold text-lg mb-2">Submit IKIGAI Quiz</h4>
              <p className="text-xs text-slate-400 max-w-xs">Answer the simple 4-step wizard about interests and career ideas.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700/80 flex items-center justify-center font-bold text-xl mb-4 relative z-10">3</div>
              <h4 className="font-bold text-lg mb-2">Examine Recommendations</h4>
              <p className="text-xs text-slate-400 max-w-xs">Browse AI suitability scores and customized learn roadmaps.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700/80 flex items-center justify-center font-bold text-xl mb-4 relative z-10">4</div>
              <h4 className="font-bold text-lg mb-2">Engage & Grow</h4>
              <p className="text-xs text-slate-400 max-w-xs">Converse with CampusGPT and track metrics on your Dashboard.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-sans">Student Success</h2>
          <p className="text-slate-400 max-w-lg mx-auto">See how other school graduates found their professional calling.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass-panel p-8 rounded-2xl flex flex-col justify-between">
            <p className="text-slate-300 italic mb-6">
              "I finished high school with no idea what major to choose. The IKIGAI questionnaire helped me understand how my interest in graphic layouts matched the software field. CampusGPT gave me simple roadmaps to learn CSS and Figma. Now I'm thriving!"
            </p>
            <div>
              <h4 className="font-bold text-sm text-blue-400">Rhea Sharma</h4>
              <p className="text-xs text-slate-500">UI Engineer Student</p>
            </div>
          </div>
          <div className="glass-panel p-8 rounded-2xl flex flex-col justify-between">
            <p className="text-slate-300 italic mb-6">
              "I was extremely stressed out about which career would sustain me financially while keeping me motivated. Chatting with CampusGPT made me feel heard. The stress-support prompts helped me break my anxiety into micro-steps."
            </p>
            <div>
              <h4 className="font-bold text-sm text-violet-400">Aman Verma</h4>
              <p className="text-xs text-slate-500">First-year CS Major</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="max-w-5xl mx-auto px-6 py-20 relative z-10 text-center">
        <div className="glass-panel p-12 md:p-16 rounded-3xl border border-blue-500/20 shadow-neon flex flex-col items-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Ready to Find Career Clarity?</h2>
          <p className="text-slate-400 max-w-2xl mb-8 leading-relaxed">
            Create your profile today. Find your calling, evaluate skill gaps, and chat with a mentor that understands you.
          </p>
          <Link to="/register" className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-lg shadow-neon hover:scale-105 transition-all">
            Join CampusGPT Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-12 border-t border-slate-800/40 bg-slate-950/60 relative z-10 mt-auto text-center text-xs text-slate-500">
        <p className="mb-2">&copy; 2026 CampusGPT. All rights reserved.</p>
        <p>Made with 💙 by AI Future Campus developers.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
