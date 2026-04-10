import React, { useState } from 'react';
import { ChevronDown, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: "Is this beginner friendly?",
    answer: "Yes, our course and community are specifically designed for beginners. We cover everything from the basic concepts of forex trading to advanced institutional strategies.",
  },
  {
    question: "What markets do you trade?",
    answer: "We primarily trade the major forex pairs (EURUSD, GBPUSD, etc.), gold (XAUUSD), and major indices like the US30 and NAS100.",
  },
  {
    question: "How accurate are the signals?",
    answer: "Our signals have a historical accuracy of over 90%. We focus on high-probability setups with a minimum risk-to-reward ratio of 1:3.",
  },
  {
    question: "Do I need a large capital to start?",
    answer: "No, you can start with as little as $100. We also teach you how to pass prop firm challenges to access larger trading capital.",
  },
  {
    question: "What platforms do I need?",
    answer: "We primarily use TradingView for analysis and MetaTrader 4/5 for execution. We provide tutorials on how to set these up.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleOpen = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-padding bg-background-alt overflow-hidden">
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
          Frequently <span className="text-gradient-gold">Asked Questions</span>
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          Everything you need to know about our trading platform and services.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-6">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="mb-4"
          >
            <button
              onClick={() => toggleOpen(index)}
              className="w-full flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-300 text-left group"
            >
              <span className="text-lg font-bold text-white group-hover:text-primary transition-colors">
                {faq.question}
              </span>
              <div className="p-2 rounded-full bg-white/5 group-hover:bg-primary/20 group-hover:text-primary transition-all">
                {openIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </div>
            </button>
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="p-8 text-gray-400 leading-relaxed border-x border-b border-white/10 rounded-b-2xl -mt-2 bg-white/5">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
