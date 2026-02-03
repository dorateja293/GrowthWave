'use client';

import React from 'react';
 
const SNAPSHOT = [
  {
    title: 'Education Websites',
    description: 'Clear, reliable websites built for parents and students.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path
          d="M12 3L2 8l10 5 10-5-10-5Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M6 10.5V16c0 1.2 2.7 3 6 3s6-1.8 6-3v-5.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    )
  },
  {
    title: 'Business Websites',
    description: 'Professional presence designed to build trust and leads.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path
          d="M4 20V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M4 12h16" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  },
  {
    title: 'Website Redesign',
    description: 'Modernize your site to feel premium and credible.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path
          d="M21 12a9 9 0 1 1-3-6.7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M21 3v6h-6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  },
  {
    title: 'Mobile-First Design',
    description: 'A clean experience across mobile, tablet, and desktop.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path
          d="M8 4h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M11 18h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }
];

export function Features() {
  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="border-y border-[#1F1F1F] py-20" aria-labelledby="services-overview-heading">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#9CA3AF]">
            Services Snapshot
          </p>
          <h2 id="services-overview-heading" className="text-3xl font-bold text-white sm:text-4xl">
            Premium, Trust-First <span className="text-[#B4F000]">Websites</span>
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SNAPSHOT.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={scrollToServices}
              className="group rounded-2xl border border-[#1F1F1F] bg-[#121212] p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#B4F000]/60 hover:shadow-[0_18px_55px_rgba(0,0,0,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B]"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#1F1F1F] bg-[#0B0B0B] text-[#B4F000] transition-colors duration-200 group-hover:bg-[#B4F000]/10">
                {item.icon}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-[#9CA3AF]">{item.description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

