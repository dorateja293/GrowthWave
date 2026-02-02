import React from 'react';
import { mockData } from '../data/mock';

const StatsSection = () => {
  const { stats } = mockData;

  return (
    <section className="py-24 bg-[rgb(26,28,30)]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="p-8 bg-[rgb(17,17,19)] rounded-2xl border border-[rgb(63,63,63)] hover:border-[rgb(218,255,1)] transition-all duration-300 hover:-translate-y-2 text-center"
            >
              <p className="text-5xl md:text-6xl font-bold text-[rgb(218,255,1)] mb-3">
                {stat.number}
              </p>
              <p className="text-[rgb(161,161,170)] font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
