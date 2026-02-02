import React from 'react';
import { GraduationCap, Building2, Rocket, BookOpen } from 'lucide-react';

const TrustSection = () => {
  const clients = [
    { name: "Education", Icon: GraduationCap },
    { name: "Business", Icon: Building2 },
    { name: "Startups", Icon: Rocket },
    { name: "Coaching", Icon: BookOpen }
  ];

  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 border-y border-[rgb(63,63,63)]">
      <div className="container mx-auto px-6">
        <p className="text-center text-[rgb(161,161,170)] text-lg mb-12">
          Trusted by education institutions and growing businesses
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {clients.map((client, index) => (
            <button
              key={index}
              onClick={scrollToServices}
              className="flex flex-col items-center justify-center p-6 bg-[rgb(26,28,30)] rounded-2xl border border-[rgb(63,63,63)] hover:border-[rgb(218,255,1)] transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <client.Icon size={40} className="text-[rgb(218,255,1)] mb-3" />
              <span className="text-white font-medium text-center">{client.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
