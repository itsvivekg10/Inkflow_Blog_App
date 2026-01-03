import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
const LandingPage = () => {
  const navigate = useNavigate()
  // Animation Variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-100">
      {/* --- Navigation --- */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent"
        >
          InkFlow.
        </motion.div>
        <div className="hidden md:flex gap-8 font-medium text-slate-600">
          {['Features', 'Top Stories', 'Community'].map((item) => (
            <a key={item} href="#" className="hover:text-indigo-600 transition-colors">{item}</a>
          ))}
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-indigo-600 text-white px-6 py-2 rounded-full font-semibold shadow-lg shadow-indigo-200 cursor-pointer"
          onClick={() => navigate('/login')}
        >
          Get Started
        </motion.button>
      </nav>

      {/* --- Hero Section --- */}
      <header className="max-w-7xl mx-auto px-8 pt-20 pb-32 text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.span 
            variants={fadeIn}
            className="inline-block py-1 px-4 rounded-full bg-indigo-50 text-indigo-700 text-sm font-bold mb-6"
          >
            ✨ The future of digital storytelling
          </motion.span>
          
          <motion.h1 
            variants={fadeIn}
            className="text-6xl md:text-8xl font-black tracking-tight mb-8"
          >
            Where ideas <br /> 
            <span className="text-indigo-600">find their voice.</span>
          </motion.h1>

          <motion.p 
            variants={fadeIn}
            className="text-xl text-slate-600 max-w-2xl mx-auto mb-10"
          >
            Join 50,000+ writers sharing stories that matter. A distraction-free 
            environment designed for deep thought and beautiful reading.
          </motion.p>

          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all group cursor-pointer" oonClick={() => navigate('/login')}>
              Start Writing <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="flex items-center justify-center gap-2 bg-white border-2 border-slate-200 px-8 py-4 rounded-2xl font-bold hover:border-indigo-400 transition-all">
              Explore Blogs
            </button>
          </motion.div>
        </motion.div>
      </header>

      {/* --- Features Grid (Interactive Cards) --- */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="text-amber-500" />}
              title="Lightning Fast"
              desc="Optimized for speed. Your readers won't wait a second."
            />
            <FeatureCard 
              icon={<Sparkles className="text-indigo-500" />}
              title="AI Enhanced"
              desc="Get smart suggestions and grammar checks as you type."
            />
            <FeatureCard 
              icon={<TrendingUp className="text-emerald-500" />}
              title="Analytics"
              desc="Deep dive into who is reading and where they come from."
            />
          </div>
        </div>
      </section>

      {/* --- Bottom CTA --- */}
      <section className="max-w-5xl mx-auto px-8 py-20">
        <motion.div 
          whileInView={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.9 }}
          className="bg-indigo-600 rounded-[3rem] p-12 text-center text-white relative overflow-hidden"
        >
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-6">Ready to share your story?</h2>
            <p className="text-indigo-100 mb-8 max-w-lg mx-auto">Sign up today and get your first 3 months of Premium features for free.</p>
            <button className="bg-white text-indigo-600 px-10 py-4 rounded-xl font-black text-lg hover:bg-indigo-50 transition-colors cursor-pointer" onClick={() => window.location.href = '/login'}>
              Join the Movement
            </button>
          </div>
          {/* Decorative Background Blur */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-400 rounded-full blur-3xl opacity-20 -mr-20 -mt-20"></div>
        </motion.div>
      </section>
    </div>
  );
};

// Sub-component for clean code
const FeatureCard = ({ icon, title, desc }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="p-8 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-2xl hover:shadow-indigo-100 transition-all group"
  >
    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{desc}</p>
  </motion.div>
);

export default LandingPage;