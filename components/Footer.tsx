'use client';

import React, { useState } from 'react';
import { mockData } from '@/lib/data';

export function Footer() {
  const { contact } = mockData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <footer id="contact" className="border-t border-[#1F1F1F] bg-[#0B0B0B]">
      <div className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="mb-16 grid gap-16 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-bold text-white">
              Get a <span className="text-[#B4F000]">Quote</span>
            </h2>
            <p className="mb-2 text-[#CFCFCF]">
              Tell us about your project and we&apos;ll get back to you within 24 hours.
            </p>
            <p className="mb-6 text-sm text-[#9CA3AF]">
              <span className="text-[#B4F000]">✓</span> No obligation •{' '}
              <span className="text-[#B4F000]">✓</span> Clear pricing
            </p>

            <p className="mb-8 text-xs text-[#9CA3AF]">
              Prefer WhatsApp?{' '}
              <a
                href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.defaultMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#B4F000] transition-colors hover:underline"
              >
                Chat with us instantly
              </a>
              .
            </p>

            {isSubmitted ? (
              <div className="rounded-xl border border-[#B4F000]/60 bg-[#121212] p-8 text-center shadow-[0_0_0_1px_rgba(180,240,0,0.08)]">
                <div className="mb-4 flex justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#B4F000] text-3xl text-[#0B0B0B]">
                    ✓
                  </span>
                </div>
                <h3 className="mb-2 text-xl font-bold text-white">Message Sent!</h3>
                <p className="text-[#9CA3AF]">
                  Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="sr-only">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    aria-required="true"
                    className="w-full rounded-xl border border-[#1F1F1F] bg-[#121212] px-6 py-4 text-white placeholder-[#9CA3AF] outline-none transition-colors duration-200 focus:border-[#B4F000] focus:ring-2 focus:ring-[#B4F000]/30"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    required
                    aria-required="true"
                    className="w-full rounded-xl border border-[#1F1F1F] bg-[#121212] px-6 py-4 text-white placeholder-[#9CA3AF] outline-none transition-colors duration-200 focus:border-[#B4F000] focus:ring-2 focus:ring-[#B4F000]/30"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="sr-only">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project (e.g., school website, business website, redesign...)"
                    required
                    aria-required="true"
                    rows={5}
                    className="w-full resize-none rounded-xl border border-[#1F1F1F] bg-[#121212] px-6 py-4 text-white placeholder-[#9CA3AF] outline-none transition-colors duration-200 focus:border-[#B4F000] focus:ring-2 focus:ring-[#B4F000]/30"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#B4F000] px-8 py-4 font-semibold text-[#0B0B0B] transition-all duration-200 hover:-translate-y-1 hover:bg-[#A3D900] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4F000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#0B0B0B] border-t-transparent" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Get a Quote
                      <span className="inline-block text-sm transition-transform duration-200 group-hover:translate-x-1">
                        →
                      </span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          <div>
            <div className="mb-12">
              <h3 className="mb-4 text-2xl font-bold text-white">
                Growth<span className="text-[#B4F000]">Wave</span>
              </h3>
              <p className="mb-3 leading-relaxed text-[#CFCFCF]">
                Building Digital Foundations for Growth.
              </p>
              <p className="mb-6 leading-relaxed text-[#9CA3AF]">
                Modern, premium websites for education institutions and businesses—designed to build trust
                and improve visibility.
              </p>
              {/* Quick response badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1F1F1F] bg-[#121212] px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-[#B4F000]" />
                <span className="text-sm font-medium text-white">
                  Usually responds within 2 hours
                </span>
              </div>
            </div>

            <div className="space-y-6">
              <a
                href={`mailto:${contact.email}`}
                className="group flex items-start gap-4 -m-2 rounded-xl border border-transparent p-2 transition-colors duration-200 hover:border-[#1F1F1F] hover:bg-[#121212]"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-[#1F1F1F] bg-[#0B0B0B] transition-colors group-hover:bg-[#B4F000]/10">
                  <span className="text-lg text-[#B4F000]">✉</span>
                </div>
                <div>
                  <p className="mb-1 text-sm text-[#9CA3AF]">Email</p>
                  <p className="font-medium text-white transition-colors duration-200 group-hover:text-[#B4F000]">
                    {contact.email}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${contact.phone.replace(/\s/g, '')}`}
                className="group flex items-start gap-4 -m-2 rounded-xl border border-transparent p-2 transition-colors duration-200 hover:border-[#1F1F1F] hover:bg-[#121212]"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-[#1F1F1F] bg-[#0B0B0B] transition-colors group-hover:bg-[#B4F000]/10">
                  <span className="text-lg text-[#B4F000]">📞</span>
                </div>
                <div>
                  <p className="mb-1 text-sm text-[#9CA3AF]">Phone / WhatsApp</p>
                  <p className="font-medium text-white transition-colors duration-200 group-hover:text-[#B4F000]">
                    {contact.phone}
                  </p>
                  <p className="text-xs text-[#9CA3AF]">Tap to call on mobile</p>
                </div>
              </a>

              <a
                href="https://instagram.com/growthwave.studio"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow GrowthWave on Instagram"
                className="group flex items-start gap-4 -m-2 rounded-xl border border-transparent p-2 transition-colors duration-200 hover:border-[#1F1F1F] hover:bg-[#121212]"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-[#1F1F1F] bg-[#0B0B0B] transition-colors group-hover:bg-[#B4F000]/10">
                  <svg
                    className="h-5 w-5 text-[#B4F000]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <p className="mb-1 text-sm text-[#9CA3AF]">Instagram</p>
                  <p className="font-medium text-white transition-colors duration-200 group-hover:text-[#B4F000]">
                    @growthwave.studio
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-2 -m-2">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-[#1F1F1F] bg-[#0B0B0B]">
                  <span className="text-lg text-[#B4F000]">📍</span>
                </div>
                <div>
                  <p className="mb-1 text-sm text-[#9CA3AF]">Based in</p>
                  <p className="font-medium text-white">India</p>
                  <p className="text-xs text-[#9CA3AF]">Serving clients worldwide</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1F1F1F] pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-[#9CA3AF]">
              © {new Date().getFullYear()} GrowthWave. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {/* Instagram icon */}
              <a
                href="https://instagram.com/growthwave.studio"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow GrowthWave on Instagram"
                className="text-[#9CA3AF] transition-colors duration-200 hover:text-[#B4F000]"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              <div className="flex gap-6 text-sm text-[#9CA3AF]">
                <a
                  href="#"
                  className="transition-colors duration-200 hover:text-[#B4F000]"
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="transition-colors duration-200 hover:text-[#B4F000]"
                >
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
          {/* Instagram text link */}
          <p className="mt-6 text-center text-sm text-[#9CA3AF]">
            Follow us on Instagram:{' '}
            <a
              href="https://instagram.com/growthwave.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B4F000] transition-colors duration-200 hover:underline"
            >
              @growthwave.studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
