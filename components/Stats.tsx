import React from 'react';

const STATS = [
  {
    number: '50+',
    label: 'Projects Delivered'
  },
  {
    number: '99%',
    label: 'Client Satisfaction'
  },
  {
    number: '7–10',
    label: 'Days Average Project Timeline'
  },
  {
    number: '1:1',
    label: 'Direct Communication'
  }
];

export function Stats() {
  return (
    <section className="py-24" aria-labelledby="stats-heading">
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Optional header */}
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#9CA3AF]">
            Results
          </p>
          <h2 id="stats-heading" className="text-3xl font-bold text-white sm:text-4xl">
            Built for <span className="text-[#B4F000]">Trust</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="group rounded-2xl border border-[#1F1F1F] bg-[#121212] p-6 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#B4F000]/60 hover:shadow-[0_18px_55px_rgba(0,0,0,0.45)] sm:p-8"
            >
              <p className="mb-2 text-4xl font-bold text-[#B4F000] transition-transform duration-200 group-hover:scale-105 sm:text-5xl md:text-6xl">
                {stat.number}
              </p>
              <p className="font-semibold text-white">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
