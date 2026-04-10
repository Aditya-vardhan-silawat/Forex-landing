import React from 'react';
import { TrendingUp, CheckCircle, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col items-center justify-center overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full -z-10" />
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-secondary/10 blur-[100px] rounded-full -z-10" />

      <div className="section-padding text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary text-xs font-bold uppercase tracking-widest mb-8"
        >
          <TrendingUp className="w-4 h-4" />
          The #1 Rated Trading Education Platform
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl font-black text-white mb-6 leading-[1.1] tracking-tight"
        >
          Master the Markets with <br />
          <span className="text-gradient-gold">Proven Strategies</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Join 1000+ traders achieving consistent profits with expert guidance, 
          real-time signals, and institutional-grade education.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button className="btn-primary w-full sm:w-auto px-8 py-4 text-lg">
            Get Started Now
          </button>
          <button className="btn-outline w-full sm:w-auto px-8 py-4 text-lg flex items-center justify-center gap-2 group">
            <Play className="w-5 h-5 fill-white group-hover:fill-primary group-hover:text-primary transition-colors" />
            View Results
          </button>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
        >
          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl font-bold text-white">1000+</span>
            <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">Students</span>
          </div>
          <div className="flex flex-col items-center gap-1 border-x border-white/10 px-8">
            <span className="text-2xl font-bold text-white">90%</span>
            <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">Success Rate</span>
          </div>
          <div className="flex flex-col items-center gap-1 md:border-r border-white/10 md:pr-8">
            <span className="text-2xl font-bold text-white">5+ Years</span>
            <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">Experience</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl font-bold text-white">92%</span>
            <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">Signal Accuracy</span>
          </div>
        </motion.div>
      </div>

      {/* Hero Image / Animated Chart Placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="relative mt-20 w-full max-w-5xl mx-auto px-6"
      >
        <div className="relative glass-card aspect-[16/9] overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
          {/* Simulated Chart */}
          <div className="absolute inset-0 flex items-end justify-center p-8 gap-1">
            {[40, 60, 45, 70, 55, 80, 65, 90, 75, 100, 85, 95].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 1, delay: 1.2 + i * 0.1 }}
                className="flex-1 bg-gradient-to-t from-primary/20 to-primary/60 rounded-t-sm"
              />
            ))}
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="p-4 rounded-full bg-primary text-black animate-pulse shadow-[0_0_30px_rgba(255,215,0,0.5)]">
              <Play className="w-8 h-8 fill-black" />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
