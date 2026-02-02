import React from 'react';
import { Star } from 'lucide-react';
import { mockData } from '../data/mock';

const TestimonialsSection = () => {
  const { testimonials } = mockData;

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            What Our <span className="text-[rgb(218,255,1)]">Clients Say</span>
          </h2>
          <p className="text-lg text-[rgb(161,161,170)] max-w-2xl mx-auto">
            Real feedback from real clients
          </p>
          <p className="text-sm text-[rgb(161,161,170)] mt-2">
            Sample testimonials shown for demonstration purposes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="p-8 bg-[rgb(26,28,30)] rounded-2xl border border-[rgb(63,63,63)] hover:border-[rgb(218,255,1)] transition-all duration-300 hover:-translate-y-2"
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, index) => (
                  <Star key={index} size={20} className="fill-[rgb(218,255,1)] text-[rgb(218,255,1)]" />
                ))}
              </div>

              {/* Content */}
              <p className="text-[rgb(161,161,170)] mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="pt-4 border-t border-[rgb(63,63,63)]">
                <p className="text-white font-semibold mb-1">
                  {testimonial.name}
                </p>
                <p className="text-[rgb(161,161,170)] text-sm">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
