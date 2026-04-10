import React from 'react';
import Navbar from '../sections/Navbar';
import Hero from '../sections/Hero';
import Stats from '../sections/Stats';
import Services from '../sections/Services';
import Results from '../sections/Results';
import WhyChooseUs from '../sections/WhyChooseUs';
import Testimonials from '../sections/Testimonials';
import CTABanner from '../sections/CTABanner';
import FAQ from '../sections/FAQ';
import Footer from '../sections/Footer';
import Watermark from '../components/Watermark';
import { useScrollReveal } from '../hooks/useScrollReveal';

const LandingPage = () => {
  useScrollReveal();

  return (
    <div className="relative bg-background min-h-screen overflow-hidden">
      {/* Background Watermark */}
      <Watermark 
        text="©ADVANSAL For testing purpose" 
        repeat={true} 
        opacity={30} 
        className="pointer-events-none"
      />
      
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <div className="fade-up">
          <Stats />
        </div>
        <div className="fade-up">
          <Services />
        </div>
        <div className="fade-up">
          <Results />
        </div>
        <div className="fade-up">
          <WhyChooseUs />
        </div>
        <div className="fade-up">
          <Testimonials />
        </div>
        <div className="fade-up">
          <CTABanner />
        </div>
        <div className="fade-up">
          <FAQ />
        </div>
      </main>
      <Footer />

      {/* Mobile Sticky CTA */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-40">
        <button className="btn-primary w-full py-4 shadow-[0_10px_30px_rgba(255,215,0,0.3)] font-black uppercase tracking-widest text-sm">
          Join Now
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
