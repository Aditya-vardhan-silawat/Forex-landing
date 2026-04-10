import React from 'react';
import { Users, TrendingUp, Calendar, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    value: "1000+",
    label: "Active Students",
    description: "Traders who have transformed their careers with our guidance.",
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-secondary" />,
    value: "90%",
    label: "Success Rate",
    description: "High-probability signals and expert market analysis.",
  },
  {
    icon: <Calendar className="w-8 h-8 text-primary" />,
    value: "5+ Years",
    label: "Experience",
    description: "Decades of combined market expertise at your fingertips.",
  },
  {
    icon: <Zap className="w-8 h-8 text-secondary" />,
    value: "92%",
    label: "Signal Accuracy",
    description: "Consistently precise entry and exit points for maximum profit.",
  },
];

const Stats = () => {
  return (
    <section id="about" className="section-padding">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card p-8 group"
          >
            <div className="mb-6 p-3 rounded-xl bg-white/5 inline-block group-hover:scale-110 transition-transform duration-300">
              {stat.icon}
            </div>
            <h3 className="text-4xl font-black text-white mb-2 group-hover:text-primary transition-colors duration-300">
              {stat.value}
            </h3>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">
              {stat.label}
            </p>
            <p className="text-gray-500 leading-relaxed">
              {stat.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
