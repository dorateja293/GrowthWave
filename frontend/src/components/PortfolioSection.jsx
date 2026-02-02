import React from 'react';
import { ArrowRight } from 'lucide-react';
import { mockData } from '../data/mock';

const PortfolioSection = () => {
  const { portfolio } = mockData;

  return (
    <section id="work" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Premium <span className="text-[rgb(218,255,1)]">Work</span> That Drives Growth
          </h2>
          <p className="text-lg text-[rgb(161,161,170)] max-w-2xl mx-auto">
            Explore our recent projects and see the quality we deliver
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolio.map((project) => (
            <div 
              key={project.id}
              className="group relative bg-[rgb(26,28,30)] rounded-2xl border border-[rgb(63,63,63)] hover:border-[rgb(218,255,1)] transition-all duration-300 hover:-translate-y-2 overflow-hidden"
            >
              {/* Tag */}
              <div className="absolute top-4 right-4 z-10">
                <span className="inline-block bg-[rgb(218,255,1)] text-[rgb(17,17,19)] text-xs font-semibold px-3 py-1 rounded-lg">
                  {project.tag}
                </span>
              </div>

              {/* Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgb(17,17,19)] to-transparent opacity-60"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-[rgb(218,255,1)] text-sm font-semibold mb-2">
                  {project.category}
                </p>
                <h3 className="text-xl font-bold text-white mb-4">
                  {project.title}
                </h3>
                <button className="w-full inline-flex items-center justify-center gap-2 bg-[rgb(26,28,30)] border-2 border-[rgb(63,63,63)] text-white hover:text-[rgb(218,255,1)] hover:border-[rgb(218,255,1)] transition-all duration-200 font-medium py-3 px-4 rounded-xl group">
                  Preview Website
                  <ArrowRight className="group-hover:translate-x-1 transition-transform duration-200" size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
