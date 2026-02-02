import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="relative overflow-hidden bg-gradient-to-br from-[rgb(26,28,30)] to-[rgb(17,17,19)] rounded-3xl border-2 border-[rgb(218,255,1)] p-12 md:p-20 text-center">
          {/* Background decorative elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-[rgb(218,255,1)]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[rgb(218,255,1)]/5 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Ready to Upgrade Your <br />
              <span className="text-[rgb(218,255,1)]">Digital Presence?</span>
            </h2>
            
            <p className="text-lg text-[rgb(161,161,170)] mb-8 max-w-2xl mx-auto">
              No long-term commitment • Free consultation
            </p>

            <button 
              onClick={() => scrollToSection('contact')}
              className="group inline-flex items-center gap-2 bg-[rgb(218,255,1)] text-[rgb(17,17,19)] px-10 py-5 rounded-xl font-semibold hover:bg-[rgb(166,190,21)] transition-all duration-200 hover:-translate-y-1 text-lg"
            >
              Let's Build Your Website
              <ArrowRight className="group-hover:translate-x-1 transition-transform duration-200" size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
