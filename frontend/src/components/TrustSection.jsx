import React from 'react';
import { GraduationCap, Building2, Rocket, BookOpen } from 'lucide-react';
import { mockData } from '../data/mock';

const TrustSection = () => {
  const { trust } = mockData;

  const iconMap = {
    GraduationCap: GraduationCap,
    Building2: Building2,
    Rocket: Rocket,
    BookOpen: BookOpen
  };

  return (
    <section className="py-20 border-y border-[rgb(63,63,63)]">
      <div className="container mx-auto px-6">
        <p className="text-center text-[rgb(161,161,170)] text-lg mb-12">
          {trust.text}
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {trust.logos.map((logo, index) => {
            const Icon = iconMap[logo.icon];
            return (
              <div 
                key={index}
                className="flex flex-col items-center justify-center p-6 bg-[rgb(26,28,30)] rounded-2xl border border-[rgb(63,63,63)] hover:border-[rgb(218,255,1)] transition-all duration-300 hover:-translate-y-1"
              >
                <Icon size={40} className="text-[rgb(218,255,1)] mb-3" />
                <span className="text-white font-medium text-center">{logo.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
