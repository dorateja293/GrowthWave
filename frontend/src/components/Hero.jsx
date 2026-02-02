import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { mockData } from '../data/mock';

const Hero = () => {
  const { hero } = mockData;

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-br from-[rgb(218,255,1)]/5 via-transparent to-transparent blur-3xl"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="text-white">Amplifying Your </span>
              <span className="text-[rgb(218,255,1)]">Digital</span>
              <br />
              <span className="text-white">Presence</span>
            </h1>
            
            <p className="text-lg md:text-xl text-[rgb(161,161,170)] max-w-xl leading-relaxed">
              GrowthWave provides all-in-one digital solutions for branding, marketing, design, and web development, helping education institutions and businesses build a strong and professional online presence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={() => scrollToSection('contact')}
                className="group bg-[rgb(218,255,1)] text-[rgb(17,17,19)] px-8 py-4 rounded-xl font-semibold hover:bg-[rgb(166,190,21)] transition-all duration-200 hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Get Started
                <ArrowRight className="group-hover:translate-x-1 transition-transform duration-200" size={20} />
              </button>
              
              <button 
                onClick={() => scrollToSection('work')}
                className="group bg-transparent text-white px-8 py-4 rounded-xl font-semibold border-2 border-[rgb(63,63,63)] hover:border-[rgb(218,255,1)] hover:bg-[rgba(218,255,1,0.1)] transition-all duration-200 hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                <Play size={20} />
                View Work
              </button>
            </div>

            <p className="text-sm text-[rgb(161,161,170)] pt-4">
              Trusted by education institutions and growing businesses
            </p>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img 
                src={hero.heroImage}
                alt="Modern website design"
                className="w-full h-auto rounded-2xl shadow-2xl hover:shadow-[0_20px_60px_rgba(218,255,1,0.2)] transition-all duration-300"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[rgb(218,255,1)]/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-[rgb(218,255,1)]/5 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
