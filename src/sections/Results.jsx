import React from 'react';
import { TrendingUp, Award, Target, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const results = [
  { week: 'Week 1', profit: '+12.5%', winRate: '88%' },
  { week: 'Week 2', profit: '+15.2%', winRate: '92%' },
  { week: 'Week 3', profit: '+9.8%', winRate: '85%' },
  { week: 'Week 4', profit: '+18.4%', winRate: '95%' },
];

const Results = () => {
  return (
    <section id="results" className="section-padding bg-background-alt overflow-hidden">
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
          Proven <span className="text-gradient-gold">Performance</span>
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          Transparent results and consistent growth. We don't just teach trading, we live it.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
        {/* Weekly Stats Slider Placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 gap-4"
        >
          {results.map((result, index) => (
            <div key={index} className="glass-card p-8 group hover:scale-105 transition-all duration-300 border-white/5 hover:border-primary/20">
              <span className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-2 block">{result.week}</span>
              <div className="text-3xl font-black text-secondary mb-1">{result.profit}</div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Target className="w-4 h-4 text-primary" />
                {result.winRate} Win Rate
              </div>
            </div>
          ))}
        </motion.div>

        {/* Profit Screenshot Placeholders */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full -z-10 animate-pulse" />
          <div className="relative glass-card aspect-[16/10] overflow-hidden group">
             {/* Simulated MT4/MT5 Screenshot */}
             <div className="absolute inset-0 p-8 flex flex-col gap-4">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white leading-none">Weekly Profit</h4>
                      <p className="text-xs text-gray-500 font-medium">Verified by FGC</p>
                    </div>
                  </div>
                  <div className="text-2xl font-black text-secondary">+$14,285.50</div>
                </div>
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center justify-between text-sm py-2 group/item hover:bg-white/5 px-2 rounded-lg transition-colors">
                    <div className="flex items-center gap-4">
                      <span className="text-gray-500 font-mono">XAUUSD</span>
                      <span className="text-secondary font-bold">BUY</span>
                      <span className="text-gray-400 font-mono">1.00 Lot</span>
                    </div>
                    <span className="text-secondary font-black font-mono">+$2,450.00</span>
                  </div>
                ))}
                <div className="mt-auto flex items-center justify-center gap-4 pt-4 border-t border-white/10">
                   <button className="text-xs text-primary font-bold uppercase tracking-widest hover:underline transition-all">View All Trades</button>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Results;
