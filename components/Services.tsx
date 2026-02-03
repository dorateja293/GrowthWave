'use client';

import React from 'react';

const SERVICES = [
  {
    id: 1,
    title: 'Website Design & Development',
    description:
      'Modern, reliable websites that build trust and make your brand look established.'
  },
  {
    id: 2,
    title: 'School & College Websites',
    description:
      'Clear information structure for parents and students—built for credibility and enquiries.'
  },
  {
    id: 3,
    title: 'Business & Corporate Websites',
    description:
      'A professional site that communicates trust quickly and supports lead generation.'
  },
  {
    id: 4,
    title: 'Website Redesign',
    description:
      'Upgrade your existing website to a premium look without disrupting your core messaging.'
  },
  {
    id: 5,
    title: 'Mobile Responsive Design',
    description:
      'A consistent experience across mobile, tablet, and desktop—clean and easy to use.'
  }
];

export function Services() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-24" aria-labelledby="services-heading">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#9CA3AF]">
            Services
          </p>
          <h2 id="services-heading" className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Everything You Need for a <span className="text-[#B4F000]">Premium</span> Website
          </h2>
        </div>

        <div className="mx-auto max-w-4xl space-y-3 sm:space-y-4">
          {SERVICES.map((service) => (
            <details
              key={service.id}
              className="group rounded-2xl border border-[#1F1F1F] bg-[#121212] px-5 py-4 transition-all duration-200 open:border-[#B4F000]/60 sm:px-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212] [&::-webkit-details-marker]:hidden">
                <span className="text-base font-semibold text-white sm:text-lg">{service.title}</span>
                <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-[#1F1F1F] text-sm text-[#9CA3AF] transition-all duration-200 group-open:rotate-45 group-open:border-[#B4F000]/60 group-open:text-[#B4F000]">
                  +
                </span>
              </summary>
              <p className="pb-2 pt-3 text-sm leading-relaxed text-[#CFCFCF] sm:text-base">
                {service.description}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={scrollToContact}
            className="group inline-flex items-center gap-2 rounded-xl bg-[#B4F000] px-8 py-4 text-sm font-semibold text-[#0B0B0B] shadow-[0_18px_45px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-1 hover:bg-[#A3D900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B]"
          >
            Get a Quote
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
