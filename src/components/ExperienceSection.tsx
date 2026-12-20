import React from 'react';
import {
  GraduationCap,
  Briefcase,
  Cpu,
  Wifi,
  Monitor,
  Languages as LanguagesIcon,
  Heart,
  ChevronRight,
  Award,
} from 'lucide-react';
import FadeIn from './FadeIn';
import { PortfolioLocaleData } from '../data/portfolioData';

interface ExperienceSectionProps {
  data: PortfolioLocaleData;
  onContactClick: () => void;
  onDownloadCv: () => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  data,
  onContactClick,
  onDownloadCv,
}) => {
  return (
    <section
      id="experience"
      className="bg-[#0C0C0C] text-[#D7E2EA] py-24 sm:py-32 px-4 sm:px-6 md:px-12 relative z-10 border-t border-[#D7E2EA]/10 select-none"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center mb-16 sm:mb-20">
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-4"
            style={{ fontSize: 'clamp(2.5rem, 9vw, 120px)' }}
          >
            {data.experienceSection.title}
          </h2>
          <p className="text-sm sm:text-base text-[#D7E2EA]/60 uppercase tracking-widest">
            {data.experienceSection.subtitle}
          </p>
        </FadeIn>

        {/* 2-Column Grid: Formation on Left, Expérience on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20 sm:mb-24">
          {/* 1. Academic Journey */}
          <FadeIn delay={0.1} y={30} className="h-full">
            <div className="bg-[#121316] rounded-3xl p-6 sm:p-8 border border-white/10 h-full flex flex-col">
              <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-white mb-6 flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-blue-400" />
                <span>{data.experienceSection.academicTitle}</span>
              </h3>

              <div className="space-y-8 flex-1">
                {data.experienceSection.education.map((item, idx) => (
                  <div
                    key={idx}
                    className="relative pl-6 border-l-2 border-blue-500/40 pb-2"
                  >
                    <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-[#121316]" />
                    <span className="inline-block px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/25 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-2">
                      {item.period}
                    </span>
                    <h4 className="text-lg font-bold text-white mb-1">
                      {item.institution}
                    </h4>
                    <p className="text-sm font-medium text-blue-200/90 mb-2">
                      {item.degree}
                    </p>
                    <p className="text-xs text-[#D7E2EA]/70 mb-3 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-[#D7E2EA]/80"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* 2. Professional Experience */}
          <FadeIn delay={0.2} y={30} className="h-full">
            <div className="bg-[#121316] rounded-3xl p-6 sm:p-8 border border-white/10 h-full flex flex-col">
              <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-white mb-6 flex items-center gap-3">
                <Briefcase className="w-6 h-6 text-purple-400" />
                <span>{data.experienceSection.professionalTitle}</span>
              </h3>

              <div className="space-y-8 flex-1">
                {data.experienceSection.experience.map((item, idx) => (
                  <div
                    key={idx}
                    className="relative pl-6 border-l-2 border-purple-500/40 pb-2"
                  >
                    <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-purple-500 ring-4 ring-[#121316]" />
                    <div className="flex items-center gap-2 mb-2">
                      <span className="inline-block px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/25 text-purple-300 text-xs font-semibold uppercase tracking-wider">
                        {item.period}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-1">
                      {item.company}
                    </h4>
                    <p className="text-sm font-medium text-purple-200/90 mb-2">
                      {item.position}
                    </p>
                    <p className="text-xs text-[#D7E2EA]/70 mb-3 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-[#D7E2EA]/80"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Technical Skill Bars */}
        <div className="mb-20 sm:mb-24">
          <FadeIn delay={0.1} y={30} className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold uppercase text-white mb-2">
              {data.skillsSection.title}
            </h3>
            <p className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60">
              {data.skillsSection.subtitle}
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {data.skillsSection.bars.map((skill, idx) => (
              <FadeIn key={skill.name} delay={idx * 0.05} y={20}>
                <div className="bg-[#121316] rounded-2xl p-5 border border-white/10 hover:border-blue-500/40 transition-colors">
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="font-semibold text-sm sm:text-base text-white">
                      {skill.name}
                    </span>
                    <span className="text-xs font-bold text-blue-400 font-mono">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: `${skill.level}%`,
                        background:
                          'linear-gradient(90deg, #3b82f6 0%, #8b5cf6 100%)',
                      }}
                    />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* 3 Skill Domain Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <FadeIn delay={0.1} y={20}>
              <div className="bg-[#121316] rounded-2xl p-6 border border-white/10 h-full">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-4">
                  <Cpu className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">
                  {data.skillsSection.domains[0]?.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#D7E2EA]/70 leading-relaxed">
                  {data.skillsSection.domains[0]?.description}
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.2} y={20}>
              <div className="bg-[#121316] rounded-2xl p-6 border border-white/10 h-full">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-4">
                  <Wifi className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">
                  {data.skillsSection.domains[1]?.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#D7E2EA]/70 leading-relaxed">
                  {data.skillsSection.domains[1]?.description}
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.3} y={20}>
              <div className="bg-[#121316] rounded-2xl p-6 border border-white/10 h-full">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
                  <Monitor className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">
                  {data.skillsSection.domains[2]?.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#D7E2EA]/70 leading-relaxed">
                  {data.skillsSection.domains[2]?.description}
                </p>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Languages and Interests */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {/* Languages */}
          <FadeIn delay={0.1} y={20}>
            <div className="bg-[#121316] rounded-2xl p-6 sm:p-8 border border-white/10">
              <h3 className="text-xl font-bold uppercase text-white mb-6 flex items-center gap-3">
                <LanguagesIcon className="w-5 h-5 text-blue-400" />
                <span>{data.languagesSection.title}</span>
              </h3>
              <div className="space-y-4">
                {data.languagesSection.languages.map((lang) => (
                  <div
                    key={lang.language}
                    className="flex justify-between items-center py-2 border-b border-white/5 last:border-0"
                  >
                    <span className="font-semibold text-white">
                      {lang.language}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-medium">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Interests */}
          <FadeIn delay={0.2} y={20}>
            <div className="bg-[#121316] rounded-2xl p-6 sm:p-8 border border-white/10">
              <h3 className="text-xl font-bold uppercase text-white mb-6 flex items-center gap-3">
                <Heart className="w-5 h-5 text-red-400" />
                <span>{data.languagesSection.interestsTitle}</span>
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {data.languagesSection.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-[#D7E2EA] font-medium"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Call to action & Footer */}
        <div className="pt-16 border-t border-[#D7E2EA]/10 flex flex-col items-center text-center">
          <FadeIn delay={0.1} y={30} className="max-w-xl">
            <p className="text-blue-400 uppercase tracking-widest text-xs font-semibold mb-3">
              {data.hero.availability}
            </p>
            <h3
              className="text-[#D7E2EA] font-black uppercase mb-6"
              style={{ fontSize: 'clamp(2rem, 5vw, 55px)' }}
            >
              {data.cta.title}
            </h3>
            <p className="text-sm text-[#D7E2EA]/70 mb-8 max-w-md mx-auto">
              {data.cta.subtitle}
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center justify-center rounded-full font-medium uppercase tracking-widest text-white transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer px-10 py-4 text-sm"
                style={{
                  background:
                    'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                  boxShadow:
                    '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                  outline: '2px solid white',
                  outlineOffset: '-3px',
                }}
              >
                {data.cta.button}
              </button>

              <button
                type="button"
                onClick={onDownloadCv}
                className="px-8 py-4 rounded-full border-2 border-[#D7E2EA]/40 text-[#D7E2EA] font-medium text-sm uppercase tracking-widest hover:bg-white/10 transition-colors cursor-pointer"
              >
                {data.cta.downloadCv}
              </button>
            </div>
          </FadeIn>

          <footer className="mt-20 text-[#D7E2EA]/40 text-xs sm:text-sm tracking-wider uppercase flex flex-col sm:flex-row items-center justify-between w-full pt-8 border-t border-[#D7E2EA]/5">
            <span>© {new Date().getFullYear()} Mike Wilfried Tamba.</span>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <a
                href="https://www.linkedin.com/in/mike-wilfried-tamba/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/miketambaw-code"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href="mailto:miketambaw@gmail.com"
                className="hover:text-white transition-colors"
              >
                Email
              </a>
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
