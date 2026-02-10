'use client';

import React from 'react';
import Image from 'next/image';

export function Hero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-br from-[#B4F000]/10 via-transparent to-transparent blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#9CA3AF]">
              Building Digital Foundations for Growth
            </p>

            <h1
              id="hero-heading"
              className="text-2xl font-bold leading-[1.1] text-white sm:text-4xl sm:leading-tight md:text-5xl lg:text-6xl"
            >
              Professional Websites for
              <br />
              <span className="text-[#B4F000]">Education Institutions</span>
              <br />
              & <span className="text-[#B4F000]">Growing Businesses</span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[#CFCFCF] sm:text-base md:text-lg">
              Modern, reliable websites that build trust, improve visibility, and drive growth for education institutions and businesses.
            </p>

            <div className="flex flex-col gap-4 pt-2 sm:flex-row">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="group flex items-center justify-center gap-2 rounded-xl bg-[#B4F000] px-8 py-4 text-sm font-semibold text-[#0B0B0B] shadow-[0_18px_45px_rgba(0,0,0,0.55)] transition-all duration-200 hover:-translate-y-1 hover:bg-[#A3D900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B]"
              >
                Get a Quote
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('work')}
                className="group flex items-center justify-center gap-2 rounded-xl border-2 border-[#1F1F1F] bg-transparent px-8 py-4 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-1 hover:border-[#B4F000] hover:bg-[#B4F000]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B]"
              >
                View Our Work
              </button>
            </div>

            {/* Trust line */}
            <p className="pt-4 text-sm text-[#9CA3AF]">
              Trusted by education institutions and growing businesses
            </p>
          </div>

          <div className="relative hidden md:block">
            <div className="relative z-10">
              <Image
                src="https://images.unsplash.com/photo-1557825835-70d97c4aa567?auto=format&fit=crop&w=1200&q=85"
                alt="Website mockup on a laptop"
                width={1200}
                height={900}
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-auto w-full rounded-2xl border border-[#1F1F1F] shadow-2xl transition-shadow duration-300 hover:shadow-[0_20px_60px_rgba(180,240,0,0.18)]"
              />
            </div>

            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#B4F000]/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 h-60 w-60 rounded-full bg-[#B4F000]/10 blur-3xl" />
          </div>
        </div>

        {/* Subtle supporting mockup */}
        <div className="mt-10 md:mt-14" aria-hidden="true">
          <div className="mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-[#1F1F1F] bg-[#121212] shadow-[0_18px_45px_rgba(0,0,0,0.35)]">
            <div className="flex items-center gap-2 border-b border-[#1F1F1F] px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#1F1F1F]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#1F1F1F]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#1F1F1F]" />
              <span className="ml-3 h-2 w-40 rounded-full bg-[#1F1F1F]" />
            </div>
            <div className="grid gap-4 p-4 sm:grid-cols-3">
              <div className="overflow-hidden rounded-xl border border-[#1F1F1F] bg-[#0B0B0B]">
                <div className="relative aspect-[16/10]">
                  <Image
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
                    alt=""
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-[#1F1F1F] bg-[#0B0B0B]">
                <div className="relative aspect-[16/10]">
                  <Image
                    src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80"
                    alt=""
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-[#1F1F1F] bg-[#0B0B0B]">
                <div className="relative aspect-[16/10]">
                  <Image
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                    alt=""
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

