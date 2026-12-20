import React from 'react';
import FadeIn from './FadeIn';
import AnimatedText from './AnimatedText';
import ContactButton from './ContactButton';
import { PortfolioLocaleData } from '../data/portfolioData';

interface AboutSectionProps {
  data: PortfolioLocaleData;
  onContactClick: () => void;
  onDownloadCv: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  data,
  onContactClick,
  onDownloadCv,
}) => {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-24 bg-[#0C0C0C] overflow-hidden select-none"
    >
      {/* 4 Decorative 3D Corner Assets */}
      {/* 1. Top-left: Moon icon */}
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-0 pointer-events-none opacity-80">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
            alt="3D Hardware Icon"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.7)]"
            loading="lazy"
          />
        </FadeIn>
      </div>

      {/* 2. Bottom-left: 3D object */}
      <div className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-0 pointer-events-none opacity-80">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
            alt="3D Decorative Object"
            className="w-[100px] sm:w-[140px] md:w-[180px] h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.7)]"
            loading="lazy"
          />
        </FadeIn>
      </div>

      {/* 3. Top-right: Lego icon */}
      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-0 pointer-events-none opacity-80">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
            alt="3D Embedded Component Icon"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.7)]"
            loading="lazy"
          />
        </FadeIn>
      </div>

      {/* 4. Bottom-right: 3D group */}
      <div className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-0 pointer-events-none opacity-80">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
            alt="3D Group Object"
            className="w-[130px] sm:w-[170px] md:w-[220px] h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.7)]"
            loading="lazy"
          />
        </FadeIn>
      </div>

      {/* Centered Content Stack */}
      <div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto text-center">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="w-full">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-8 sm:mb-12 md:mb-14"
            style={{ fontSize: 'clamp(2.8rem, 11vw, 150px)' }}
          >
            {data.about.title}
          </h2>
        </FadeIn>

        {/* Animated Paragraph with character-by-character scroll opacity */}
        <div className="max-w-[620px] mx-auto text-center px-4 mb-10 sm:mb-12">
          <AnimatedText
            text={data.about.animatedBio}
            className="text-[#D7E2EA] font-medium text-center text-sm sm:text-base md:text-lg"
          />
        </div>

        {/* Quick Stats Grid */}
        <FadeIn delay={0.2} y={30} className="w-full max-w-2xl px-4 mb-12 sm:mb-16">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm">
            {data.about.quickStats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-2">
                <span className="text-xl sm:text-2xl md:text-3xl font-black text-white">
                  {stat.value}
                </span>
                <span className="text-[11px] sm:text-xs uppercase tracking-wider text-[#D7E2EA]/60 mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Action Buttons */}
        <FadeIn delay={0.25} y={20} className="flex flex-wrap items-center justify-center gap-4">
          <ContactButton
            onClick={onContactClick}
            label={data.about.contactButton}
          />
          <button
            type="button"
            onClick={onDownloadCv}
            className="px-8 py-3.5 rounded-full border-2 border-[#D7E2EA]/40 text-[#D7E2EA] font-medium text-xs sm:text-sm uppercase tracking-widest hover:bg-white/10 transition-colors cursor-pointer"
          >
            {data.hero.downloadCv}
          </button>
        </FadeIn>
      </div>
    </section>
  );
};

export default AboutSection;
