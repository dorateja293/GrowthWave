'use client';

import React, { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  // { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' }
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-[#1F1F1F] bg-[#0B0B0B]/95 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="text-2xl font-bold text-white transition-colors duration-200 hover:text-[#B4F000]"
          aria-label="Scroll to top"
        >
          Growth<span className="text-[#B4F000]">Wave</span>
        </button>

        <nav className="hidden items-center space-x-8 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="font-medium text-[#9CA3AF] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B]"
            >
              {item.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="ml-4 rounded-xl bg-[#B4F000] px-6 py-3 text-sm font-semibold text-[#0B0B0B] shadow-[0_14px_40px_rgba(0,0,0,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A3D900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B]"
          >
            Get a Quote
          </button>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1F1F1F] text-white md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B]"
          aria-label="Toggle navigation"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          <span className="sr-only">Toggle main menu</span>
          <span className="relative flex h-4 w-4 flex-col justify-between">
            <span
              className={`h-[2px] w-full bg-white transition-transform duration-200 ${
                isMobileMenuOpen ? 'translate-y-[6px] rotate-45' : ''
              }`}
            />
            <span
              className={`h-[2px] w-full bg-white transition-opacity duration-200 ${
                isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`h-[2px] w-full bg-white transition-transform duration-200 ${
                isMobileMenuOpen ? '-translate-y-[6px] -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-[#1F1F1F] bg-[#0B0B0B] md:hidden">
          <nav
            className="mx-auto max-w-6xl space-y-2 px-4 py-6 text-[#9CA3AF]"
            aria-label="Mobile primary"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="block w-full rounded-md px-4 py-2 text-left transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B]"
              >
                {item.label}
              </button>
            ))}
            <div className="px-4 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="w-full rounded-xl bg-[#B4F000] px-6 py-3 text-sm font-semibold text-[#0B0B0B] transition-colors hover:bg-[#A3D900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B]"
              >
                Get a Quote
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

