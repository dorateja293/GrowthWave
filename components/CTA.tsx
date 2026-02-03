'use client';

import React from 'react';

export function CTA() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24" id="cta">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-[#B4F000]/60 bg-[#121212] p-10 text-center shadow-[0_0_0_1px_rgba(180,240,0,0.08)] md:p-16 lg:p-20">
          <div className="pointer-events-none absolute left-0 top-0 h-64 w-64 rounded-full bg-[#B4F000]/12 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#B4F000]/10 blur-3xl" />

          <div className="relative z-10">
            <h2 className="mb-6 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Ready to Get a Website That <br className="hidden sm:block" />
              <span className="text-[#B4F000]">Actually Brings Results?</span>
            </h2>

            <p className="mx-auto mb-10 max-w-2xl text-base text-[#CFCFCF] sm:text-lg">
              GrowthWave builds premium, trust-first websites for education institutions and businesses.
            </p>

            <button
              type="button"
              onClick={scrollToContact}
              className="group inline-flex items-center gap-2 rounded-xl bg-[#B4F000] px-8 py-4 text-base font-semibold text-[#0B0B0B] shadow-[0_18px_45px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-1 hover:bg-[#A3D900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B] sm:px-10 sm:py-5 sm:text-lg"
            >
              Get a Quote
              <span className="inline-block text-xl transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </button>

            <p className="mt-4 text-sm text-[#9CA3AF]">
              Clear pricing • No long-term commitment
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
