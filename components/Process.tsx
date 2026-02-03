import React from 'react';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description: 'We align on goals, audience, and priorities'
  },
  {
    number: '02',
    title: 'Design',
    description: 'A calm, premium layout built for clarity'
  },
  {
    number: '03',
    title: 'Develop',
    description: 'A reliable site that works smoothly on every device'
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Testing, launch, and post-launch support'
  }
];

export function Process() {
  return (
    <section className="py-24" id="process" aria-labelledby="process-heading">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#9CA3AF]">
            How We Work
          </p>
          <h2 id="process-heading" className="mb-6 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Our Proven <span className="text-[#B4F000]">Process</span>
          </h2>
          <p className="mx-auto max-w-2xl text-base text-[#CFCFCF] sm:text-lg">
            A simple, reassuring workflow—from first call to launch
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, index) => (
            <div
              key={step.number}
              className="relative rounded-2xl border border-[#1F1F1F] bg-[#121212] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#B4F000]/60 hover:shadow-[0_18px_55px_rgba(0,0,0,0.45)] sm:p-8"
            >
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#B4F000] sm:h-16 sm:w-16">
                <span className="text-xl font-bold text-[#0B0B0B] sm:text-2xl">
                  {step.number}
                </span>
              </div>

              <h3 className="mb-2 text-xl font-bold text-white sm:mb-3 sm:text-2xl">{step.title}</h3>
              <p className="text-sm text-[#CFCFCF] sm:text-base">{step.description}</p>

              {index < PROCESS_STEPS.length - 1 && (
                <div className="absolute -right-4 top-1/2 hidden -translate-y-1/2 lg:block">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                    <path
                      d="M4 16H28M28 16L20 8M28 16L20 24"
                      stroke="#B4F000"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
