import React from 'react';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    role: 'Principal',
    organization: 'ABC School',
    content: 'GrowthWave transformed our school\'s online presence. The website is beautiful, easy to manage, and parents love it! Our admission inquiries have increased significantly.',
    rating: 5,
    initials: 'RK'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Founder',
    organization: 'TechStart Solutions',
    content: 'Professional, responsive, and delivered on time. Our business website has significantly improved our credibility. The team truly understood our vision.',
    rating: 5,
    initials: 'PS'
  },
  {
    id: 3,
    name: 'Amit Patel',
    role: 'Director',
    organization: 'Excel Coaching Institute',
    content: 'Excellent work! The team understood our requirements perfectly and created a website that truly represents our brand. Students find it easy to navigate.',
    rating: 5,
    initials: 'AP'
  }
];

export function Testimonials() {
  return (
    <section className="py-24" id="testimonials">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#9CA3AF]">
            Testimonials
          </p>
          <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            What Our <span className="text-[#B4F000]">Clients Say</span>
          </h2>
          <p className="mx-auto max-w-2xl text-base text-[#CFCFCF] sm:text-lg">
            Short feedback that reflects the experience we aim to deliver
          </p>
          <p className="mt-2 text-sm text-[#9CA3AF]">
            Sample testimonials shown for demonstration purposes.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <article
              key={testimonial.id}
              className="flex flex-col rounded-2xl border border-[#1F1F1F] bg-[#121212] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#B4F000]/60 hover:shadow-[0_18px_55px_rgba(0,0,0,0.45)] sm:p-7 lg:p-8"
            >
              {/* Stars */}
              <div className="mb-5 flex gap-1" role="img" aria-label={`${testimonial.rating} out of 5 stars`}>
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                  <span
                    key={index}
                    aria-hidden="true"
                    className="text-lg text-[#B4F000]"
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="mb-6 flex-1 text-base leading-relaxed text-[#CFCFCF] sm:text-[15px]">
                &ldquo;{testimonial.content}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4 border-t border-[#1F1F1F] pt-5">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#B4F000] text-sm font-bold text-[#0B0B0B]">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-semibold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-[#9CA3AF]">
                    {testimonial.role}, {testimonial.organization}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
