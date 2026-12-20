import React from 'react';
import FadeIn from './FadeIn';
import { PortfolioLocaleData } from '../data/portfolioData';

interface ServicesSectionProps {
  data: PortfolioLocaleData;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ data }) => {
  return (
    <section
      id="services"
      className="bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-12 py-20 sm:py-24 md:py-32 w-full relative z-0"
    >
      <div className="max-w-5xl mx-auto w-full">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center">
          <h2
            className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
            style={{ fontSize: 'clamp(2.8rem, 11vw, 150px)' }}
          >
            {data.services.title}
          </h2>
        </FadeIn>

        {/* 5 Service items in vertical list */}
        <div className="flex flex-col w-full border-t border-[rgba(12,12,12,0.15)]">
          {data.services.items.map((service, index) => (
            <FadeIn
              key={service.id}
              delay={index * 0.1}
              y={30}
              className="w-full"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-10 py-8 sm:py-10 md:py-12 border-b border-[rgba(12,12,12,0.15)] group transition-colors duration-300 hover:bg-black/[0.02] px-2 sm:px-4 rounded-xl">
                {/* Huge Number */}
                <div
                  className="font-black text-[#0C0C0C] leading-none select-none flex-shrink-0"
                  style={{ fontSize: 'clamp(2.8rem, 9vw, 130px)' }}
                >
                  {service.id}
                </div>

                {/* Name + Description + Tags stacked vertically */}
                <div className="flex flex-col flex-grow sm:pl-6 md:pl-10">
                  <h3
                    className="font-medium uppercase text-[#0C0C0C] mb-2 sm:mb-3 tracking-wide"
                    style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                  >
                    {service.name}
                  </h3>
                  <p
                    className="font-light leading-relaxed max-w-2xl text-[#0C0C0C]/70 mb-4"
                    style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1.2rem)' }}
                  >
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-black/5 text-[#0C0C0C] text-xs font-semibold rounded-full uppercase tracking-wider"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
