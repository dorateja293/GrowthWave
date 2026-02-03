import React from 'react';
import { mockData } from '@/lib/data';

export function WhyChooseUs() {
  const { whyChooseUs } = mockData;

  return (
    <section className="py-24" id="why-us">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Why <span className="text-[#B4F000]">Choose Us</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#CFCFCF]">
            A calm, professional process—with direct communication and clear expectations.
          </p>
        </div>

        <div className="mx-auto max-w-3xl space-y-4">
          {whyChooseUs.map((reason) => (
            <div
              key={reason}
              className="flex items-start gap-4 rounded-2xl border border-[#1F1F1F] bg-[#121212] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#B4F000]/60 hover:shadow-[0_18px_55px_rgba(0,0,0,0.35)] focus-within:border-[#B4F000]/60"
            >
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#B4F000]">
                <span className="text-lg font-bold text-[#0B0B0B]">✓</span>
              </div>
              <p className="pt-1 text-lg font-medium text-white">{reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

