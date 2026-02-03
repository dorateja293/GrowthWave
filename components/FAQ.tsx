'use client';

import React from 'react';

const FAQS = [
  {
    id: 1,
    question: 'How long does a website take?',
    answer: 'Most projects are completed in 7–10 days, depending on scope. We share a clear timeline before we start so expectations stay aligned.'
  },
  {
    id: 2,
    question: 'Do you work with education institutions?',
    answer: 'Yes. We build websites for schools, colleges, coaching centers, and training institutes with a focus on trust, clarity, and easy navigation.'
  },
  {
    id: 3,
    question: 'Do you redesign existing websites?',
    answer: 'Yes. We can modernize your website to feel more premium, improve structure, and make the experience clearer—without changing your brand tone.'
  },
  {
    id: 4,
    question: 'Do you provide domain & hosting support?',
    answer: 'Yes, we assist with domain, hosting, and deployment guidance if required.'
  },
  {
    id: 5,
    question: 'How do we get started?',
    answer: 'Click “Get a Quote” and share your requirements. We’ll confirm scope, timeline, and pricing, then begin once everything is clear.'
  }
];

export function FAQ() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24" id="faq">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#9CA3AF]">
            FAQ
          </p>
          <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Common <span className="text-[#B4F000]">Questions</span>
          </h2>
          <p className="mx-auto max-w-2xl text-base text-[#CFCFCF] sm:text-lg">
            Everything you need to know before getting started
          </p>
        </div>

        <div className="mx-auto max-w-3xl space-y-3">
          {FAQS.map((faq) => (
            <details
              key={faq.id}
              className="group rounded-2xl border border-[#1F1F1F] bg-[#121212] px-6 py-4 transition-all duration-200 open:border-[#B4F000]/60"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-2 text-left text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212] [&::-webkit-details-marker]:hidden">
                <span className="text-base font-semibold sm:text-lg">{faq.question}</span>
                <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-[#1F1F1F] text-sm text-[#9CA3AF] transition-all duration-200 group-open:rotate-45 group-open:border-[#B4F000]/60 group-open:text-[#B4F000]">
                  +
                </span>
              </summary>
              <p className="pb-2 pt-4 leading-relaxed text-[#CFCFCF]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="mb-4 text-[#9CA3AF]">
            Still have questions? We&apos;re here to help.
          </p>
          <button
            type="button"
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#B4F000] bg-transparent px-8 py-4 font-semibold text-[#B4F000] transition-all duration-200 hover:-translate-y-1 hover:bg-[#B4F000] hover:text-[#0B0B0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B]"
          >
            Contact Us
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
