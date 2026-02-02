import React from 'react';
import { mockData } from '../data/mock';

const ProcessSection = () => {
  const { process } = mockData;

  return (
    <section className="py-24 bg-[rgb(26,28,30)]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Proven <span className="text-[rgb(218,255,1)]">Process</span> for Success
          </h2>
          <p className="text-lg text-[rgb(161,161,170)] max-w-2xl mx-auto">
            A streamlined approach that delivers results
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {process.map((step, index) => (
            <div 
              key={index}
              className="relative p-8 bg-[rgb(17,17,19)] rounded-2xl border border-[rgb(63,63,63)] hover:border-[rgb(218,255,1)] transition-all duration-300 hover:-translate-y-2"
            >
              {/* Number Badge */}
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[rgb(218,255,1)] rounded-xl mb-6">
                <span className="text-2xl font-bold text-[rgb(17,17,19)]">
                  {step.number}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">
                {step.title}
              </h3>
              
              <p className="text-[rgb(161,161,170)]">
                {step.description}
              </p>

              {/* Arrow connector (hidden on last item) */}
              {index < process.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M4 16H28M28 16L20 8M28 16L20 24" stroke="rgb(218,255,1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
