import React from 'react';
import { Signal, BookOpen, Users, Settings, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    icon: <Signal className="w-8 h-8 text-primary" />,
    title: "Forex Signals",
    description: "Receive high-accuracy daily signals with clear entry, SL, and TP targets directly to your phone.",
    cta: "Get Signals",
  },
  {
    icon: <BookOpen className="w-8 h-8 text-secondary" />,
    title: "Trading Course",
    description: "Master the markets from beginner to pro with our comprehensive, step-by-step video modules.",
    cta: "Enroll Now",
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: "1:1 Mentorship",
    description: "Get personalized guidance and live trading sessions with our lead expert traders.",
    cta: "Apply Now",
  },
  {
    icon: <Settings className="w-8 h-8 text-secondary" />,
    title: "Account Management",
    description: "Let our professional team manage your capital with advanced risk management protocols.",
    cta: "Learn More",
  },
];

const Services = () => {
  return (
    <section id="services" className="section-padding overflow-hidden">
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
          Comprehensive <span className="text-gradient-gold">Trading Solutions</span>
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          Choose the path that fits your trading style and goals. 
          From automated signals to personalized mentorship.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="glass-card p-10 flex flex-col md:flex-row gap-8 items-start group hover:bg-white/5"
          >
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:border-primary/50 group-hover:bg-primary/5 transition-all duration-300">
              {service.icon}
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                {service.description}
              </p>
              <button className="flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all duration-300 group/btn uppercase tracking-widest text-xs">
                {service.cta}
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform duration-300" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
