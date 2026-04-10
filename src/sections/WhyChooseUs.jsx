import React from 'react';
import { ShieldCheck, Monitor, Zap, HeartHandshake, Award, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-primary" />,
    title: "Institutional Strategies",
    description: "Learn how the big banks and hedge funds trade the market with institutional-grade logic.",
  },
  {
    icon: <Monitor className="w-6 h-6 text-secondary" />,
    title: "Live Market Analysis",
    description: "Get real-time insights and live analysis sessions during the London and New York sessions.",
  },
  {
    icon: <Zap className="w-6 h-6 text-primary" />,
    title: "Risk Management",
    description: "Master the art of preservation. We focus on protecting your capital before growing it.",
  },
  {
    icon: <HeartHandshake className="w-6 h-6 text-secondary" />,
    title: "Beginner Friendly",
    description: "No prior experience? No problem. Our step-by-step curriculum is designed for everyone.",
  },
  {
    icon: <Award className="w-6 h-6 text-primary" />,
    title: "Lifetime Access",
    description: "Join our community once and get lifetime access to all updates and ongoing support.",
  },
  {
    icon: <Target className="w-6 h-6 text-secondary" />,
    title: "Prop Firm Ready",
    description: "Our strategies are specifically designed to help you pass prop firm challenges and scale.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding overflow-hidden">
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
          Why Choose <span className="text-gradient-gold">FGC Trading?</span>
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          We provide the tools, knowledge, and community you need to achieve 
          financial freedom through the markets.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card p-8 group hover:bg-white/5 border-white/5 hover:border-primary/20"
          >
            <div className="mb-6 p-4 rounded-xl bg-white/5 inline-block group-hover:scale-110 transition-transform duration-300">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors duration-300">
              {feature.title}
            </h3>
            <p className="text-gray-500 leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
