import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Alex Thompson",
    role: "Full-time Trader",
    image: "https://i.pravatar.cc/150?u=alex",
    feedback: "FGC's strategies changed my trading forever. I went from losing money to consistently profitable in just 3 months. The community is amazing!",
    rating: 5,
  },
  {
    name: "Sarah Jenkins",
    role: "Part-time Trader",
    image: "https://i.pravatar.cc/150?u=sarah",
    feedback: "The signals are incredibly accurate. I've been with FGC for over a year now, and it's the only platform I trust. Highly recommend!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Newbie Trader",
    image: "https://i.pravatar.cc/150?u=michael",
    feedback: "As a beginner, the course was so easy to follow. I learned more in 2 weeks than I did in 6 months on YouTube. Thanks FGC team!",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-padding bg-background-alt overflow-hidden">
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
          What Our <span className="text-gradient-gold">Traders Say</span>
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          Join a community of successful traders who have transformed their lives with FGC.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="glass-card p-10 relative group hover:bg-white/5 border-white/5 hover:border-primary/20"
          >
            <div className="absolute top-8 right-8 text-primary/10 group-hover:text-primary/20 transition-colors">
              <Quote className="w-16 h-16" />
            </div>
            
            <div className="flex gap-1 mb-6">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
              ))}
            </div>

            <p className="text-gray-400 italic mb-8 leading-relaxed relative z-10">
              "{testimonial.feedback}"
            </p>

            <div className="flex items-center gap-4 mt-auto">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-12 h-12 rounded-full border-2 border-primary/20 p-1 group-hover:border-primary transition-all duration-300"
              />
              <div>
                <h4 className="font-bold text-white leading-none mb-1">{testimonial.name}</h4>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-widest">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
