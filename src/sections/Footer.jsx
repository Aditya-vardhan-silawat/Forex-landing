import React from 'react';
import { TrendingUp, Send, Mail, Phone, MapPin, Globe, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer id="contact" className="section-padding bg-background border-t border-white/10 pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        {/* Brand */}
        <div className="col-span-1 md:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2 group cursor-pointer mb-6">
            <div className="p-2 bg-primary rounded-lg group-hover:rotate-12 transition-transform duration-300">
              <TrendingUp className="w-6 h-6 text-black" />
            </div>
            <span className="text-xl font-bold tracking-tighter text-white">
              FGC <span className="text-primary">TRADING</span>
            </span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-8">
            Empowering traders worldwide with institutional-grade education, real-time signals, 
            and a community-driven approach to financial freedom.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="p-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-primary hover:text-black transition-all">
              <Globe className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-primary hover:text-black transition-all">
              <MessageSquare className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-primary hover:text-black transition-all">
              <Send className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
          <ul className="flex flex-col gap-4 text-sm font-medium text-gray-500">
            <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
            <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
            <li><a href="#results" className="hover:text-primary transition-colors">Results</a></li>
            <li><a href="#testimonials" className="hover:text-primary transition-colors">Testimonials</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-widest text-xs">Contact Us</h4>
          <ul className="flex flex-col gap-4 text-sm font-medium text-gray-500">
            <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-primary" /> support@fgctrading.com</li>
            <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-primary" /> +1 (555) 000-0000</li>
            <li className="flex items-center gap-3"><MapPin className="w-4 h-4 text-primary" /> London, United Kingdom</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-widest text-xs">Newsletter</h4>
          <p className="text-gray-500 text-sm mb-6 leading-relaxed">
            Subscribe to our weekly newsletter for market analysis and trading tips.
          </p>
          <form className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-primary focus:outline-none transition-all"
            />
            <button className="btn-primary w-full py-4 text-sm">Subscribe Now</button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 py-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-xs text-gray-500 font-medium uppercase tracking-widest">
          © 2026 ADVANSAL. ALL RIGHTS RESERVED.
        </p>
        <div className="flex items-center gap-8 text-xs text-gray-500 font-medium uppercase tracking-widest">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
