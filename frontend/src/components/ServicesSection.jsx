import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { Globe, GraduationCap, Building2, RefreshCw, Smartphone } from 'lucide-react';
import { mockData } from '../data/mock';

const ServicesSection = () => {
  const { services } = mockData;

  const iconMap = [Globe, GraduationCap, Building2, RefreshCw, Smartphone];

  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            How We Take Your Business to the <span className="text-[rgb(218,255,1)]">Next Level</span>
          </h2>
          <p className="text-lg text-[rgb(161,161,170)] max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to your needs
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {services.map((service, index) => {
              const Icon = iconMap[index];
              return (
                <AccordionItem 
                  key={service.id} 
                  value={`item-${service.id}`}
                  className="bg-[rgb(26,28,30)] border border-[rgb(63,63,63)] rounded-2xl px-6 hover:border-[rgb(218,255,1)] transition-all duration-300"
                >
                  <AccordionTrigger className="text-white hover:text-[rgb(218,255,1)] text-left py-6 hover:no-underline">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-[rgb(38,40,42)] rounded-xl flex items-center justify-center">
                        <Icon size={24} className="text-[rgb(218,255,1)]" />
                      </div>
                      <span className="font-semibold text-lg">{service.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-[rgb(161,161,170)] pb-6 pl-16">
                    {service.description}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
