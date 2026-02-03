'use client';

import React from 'react';
import Image from 'next/image';
import { mockData } from '@/lib/data';

export function Work() {
  const { portfolio } = mockData;

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="work" className="py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#9CA3AF]">Work</p>
          <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Selected <span className="text-[#B4F000]">Projects</span>
          </h2>
          <p className="mx-auto max-w-2xl text-base text-[#CFCFCF] sm:text-lg">
            A curated set of demo projects that reflect our style and quality bar
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((project) => (
            <article
              key={project.id}
              className="group relative overflow-hidden rounded-2xl border border-[#1F1F1F] bg-[#121212] transition-all duration-200 hover:-translate-y-1 hover:border-[#B4F000]/60 hover:shadow-[0_18px_55px_rgba(0,0,0,0.45)] focus-within:border-[#B4F000]/60"
            >
              {/* Tag */}
              <div className="absolute right-4 top-4 z-10">
                <span className="inline-block rounded-lg bg-[#B4F000] px-3 py-1 text-xs font-semibold text-[#0B0B0B]">
                  {project.tag}
                </span>
              </div>

              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={`${project.title} - ${project.category} website`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent opacity-80" />
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#B4F000] sm:text-sm">
                  {project.category}
                </p>
                <h3 className="mb-5 text-lg font-bold text-white sm:text-xl">
                  {project.title}
                </h3>
                <a
                  href={(project as any).demoUrl ?? project.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#1F1F1F] bg-transparent px-4 py-3 font-semibold text-white transition-all duration-200 hover:border-[#B4F000] hover:bg-[#B4F000]/10 hover:text-[#B4F000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212]"
                  aria-label={`View live demo for ${project.title}`}
                >
                  View Live Demo
                  <span className="inline-block text-sm transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="mb-4 text-[#9CA3AF]">Want something similar for your organization?</p>
          <button
            type="button"
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 rounded-xl bg-[#B4F000] px-8 py-4 font-semibold text-[#0B0B0B] transition-all duration-200 hover:-translate-y-1 hover:bg-[#A3D900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B]"
          >
            Get a Quote
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
