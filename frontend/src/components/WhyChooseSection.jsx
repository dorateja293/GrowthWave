import React from 'react';
import { Check } from 'lucide-react';
import { mockData } from '../data/mock';

const WhyChooseSection = () => {
  const { whyChooseUs } = mockData;

  return (
    <section className="py-24 bg-[rgb(26,28,30)]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Why <span className="text-[rgb(218,255,1)]">Choose Us</span>
          </h2>
          <p className="text-lg text-[rgb(161,161,170)] max-w-2xl mx-auto">
            We're committed to delivering exceptional results
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {whyChooseUs.map((reason, index) => (
            <div 
              key={index}
              className="flex items-start gap-4 p-6 bg-[rgb(17,17,19)] rounded-2xl border border-[rgb(63,63,63)] hover:border-[rgb(218,255,1)] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex-shrink-0 w-8 h-8 bg-[rgb(218,255,1)] rounded-lg flex items-center justify-center">
                <Check size={20} className="text-[rgb(17,17,19)]" />
              </div>
              <p className="text-lg text-white font-medium pt-1">
                {reason}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
