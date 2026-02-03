import React from 'react';
import Image from 'next/image';
import { mockData } from '@/lib/data';

export function About() {
  const { about } = mockData;

  return (
    <section id="about" className="py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid items-center gap-16 md:grid-cols-2">
          <div className="relative">
            <div className="relative z-10">
              <Image
                src={about.image}
                alt="Team collaboration"
                width={1200}
                height={900}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-auto w-full rounded-2xl border border-[#1F1F1F] shadow-2xl"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 -z-10 h-full w-full rounded-2xl border-2 border-[#B4F000]" />
          </div>

          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#9CA3AF]">
              Value
            </p>

            <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl">
              We Build <span className="text-[#B4F000]">Digital Experiences</span> That
              Actually Work
            </h2>

            <p className="text-lg leading-relaxed text-[#CFCFCF]">
              We focus on clarity, usability, performance, and trust—so your website feels premium,
              communicates instantly, and supports real growth.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="rounded-xl border border-[#1F1F1F] bg-[#121212] p-6">
                <p className="mb-2 text-3xl font-bold text-[#B4F000]">Clarity</p>
                <p className="text-sm text-[#9CA3AF]">Clear messaging</p>
              </div>
              <div className="rounded-xl border border-[#1F1F1F] bg-[#121212] p-6">
                <p className="mb-2 text-3xl font-bold text-[#B4F000]">Usability</p>
                <p className="text-sm text-[#9CA3AF]">Easy to navigate</p>
              </div>
              <div className="rounded-xl border border-[#1F1F1F] bg-[#121212] p-6">
                <p className="mb-2 text-3xl font-bold text-[#B4F000]">Performance</p>
                <p className="text-sm text-[#9CA3AF]">Optimized experience</p>
              </div>
              <div className="rounded-xl border border-[#1F1F1F] bg-[#121212] p-6">
                <p className="mb-2 text-3xl font-bold text-[#B4F000]">Trust</p>
                <p className="text-sm text-[#9CA3AF]">Reliable partner</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

