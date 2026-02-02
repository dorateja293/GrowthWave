import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { mockData } from '../data/mock';

const FAQSection = () => {
  const { faqs } = mockData;

  return (
    <section className="py-24 bg-[rgb(26,28,30)]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Frequently Asked <span className="text-[rgb(218,255,1)]">Questions</span>
          </h2>
          <p className="text-lg text-[rgb(161,161,170)] max-w-2xl mx-auto">
            Got questions? We've got answers
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq) => (
              <AccordionItem 
                key={faq.id} 
                value={`item-${faq.id}`}
                className="bg-[rgb(17,17,19)] border border-[rgb(63,63,63)] rounded-2xl px-6 hover:border-[rgb(218,255,1)] transition-all duration-300"
              >
                <AccordionTrigger className="text-white hover:text-[rgb(218,255,1)] text-left py-6 hover:no-underline">
                  <span className="font-semibold text-lg">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-[rgb(161,161,170)] pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
