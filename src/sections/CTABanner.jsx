import React from 'react';
import { motion } from 'framer-motion';

const CTABanner = () => {
  return (
    <section className="section-padding overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative glass-card p-12 md:p-20 overflow-hidden text-center"
        >
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 -z-10 animate-gradient" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/20 blur-[100px] rounded-full -z-10 animate-pulse" />

          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight tracking-tight">
            Start Your <span className="text-gradient-gold">Trading Journey</span> Today
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            Don't let another opportunity pass you by. Join thousands of traders 
            and start making consistent profits now.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="btn-primary w-full sm:w-auto px-10 py-5 text-xl">
              Join FGC Now
            </button>
            <button className="btn-outline w-full sm:w-auto px-10 py-5 text-xl">
              Contact Support
            </button>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
            {/* Trust Badges Placeholder */}
            <span className="text-xs font-bold uppercase tracking-widest text-white">Trustpilot ★★★★☆</span>
            <span className="text-xs font-bold uppercase tracking-widest text-white">Verified by TradingView</span>
            <span className="text-xs font-bold uppercase tracking-widest text-white">MetaTrader 5 Integrated</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABanner;
