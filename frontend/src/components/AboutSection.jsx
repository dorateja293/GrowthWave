import React from 'react';
import { mockData } from '../data/mock';

const AboutSection = () => {
  const { about } = mockData;

  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <div className="relative">
            <div className="relative z-10">
              <img 
                src={about.image}
                alt="Team collaboration"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-[rgb(218,255,1)] rounded-2xl -z-10"></div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              We Build <span className="text-[rgb(218,255,1)]">Digital Experiences</span> That Actually Work
            </h2>
            
            <p className="text-lg text-[rgb(161,161,170)] leading-relaxed">
              We focus on clarity, usability, performance, and trust to ensure every digital experience not only looks professional but also delivers real results for organizations.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="p-6 bg-[rgb(26,28,30)] rounded-xl border border-[rgb(63,63,63)]">
                <p className="text-3xl font-bold text-[rgb(218,255,1)] mb-2">Clarity</p>
                <p className="text-[rgb(161,161,170)] text-sm">Clear messaging</p>
              </div>
              <div className="p-6 bg-[rgb(26,28,30)] rounded-xl border border-[rgb(63,63,63)]">
                <p className="text-3xl font-bold text-[rgb(218,255,1)] mb-2">Usability</p>
                <p className="text-[rgb(161,161,170)] text-sm">Easy to navigate</p>
              </div>
              <div className="p-6 bg-[rgb(26,28,30)] rounded-xl border border-[rgb(63,63,63)]">
                <p className="text-3xl font-bold text-[rgb(218,255,1)] mb-2">Performance</p>
                <p className="text-[rgb(161,161,170)] text-sm">Lightning fast</p>
              </div>
              <div className="p-6 bg-[rgb(26,28,30)] rounded-xl border border-[rgb(63,63,63)]">
                <p className="text-3xl font-bold text-[rgb(218,255,1)] mb-2">Trust</p>
                <p className="text-[rgb(161,161,170)] text-sm">Reliable partner</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
