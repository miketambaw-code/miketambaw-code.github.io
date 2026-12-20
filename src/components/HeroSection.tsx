import React from 'react';
import { Languages, Download, Linkedin, Github, Mail, Sparkles, MapPin } from 'lucide-react';
import FadeIn from './FadeIn';
import Magnet from './Magnet';
import ContactButton from './ContactButton';
import { PortfolioLocaleData } from '../data/portfolioData';

interface HeroSectionProps {
  data: PortfolioLocaleData;
  lang: 'fr' | 'en';
  onToggleLang: () => void;
  onContactClick: () => void;
  onDownloadCv: () => void;
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  data,
  lang,
  onToggleLang,
  onContactClick,
  onDownloadCv,
  onNavigate,
}) => {
  return (
    <section
      id="hero"
      className="relative h-[100dvh] min-h-[660px] w-full flex flex-col justify-between overflow-x-clip bg-[#0C0C0C] select-none"
    >
      {/* 1. Top Navbar */}
      <FadeIn delay={0} y={-20} className="w-full z-20">
        <header>
          <nav
            aria-label="Main Navigation"
            className="flex items-center justify-between w-full px-4 sm:px-8 md:px-12 pt-5 md:pt-8 text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-base lg:text-[1.25rem]"
          >
            <div className="flex items-center gap-3 sm:gap-6 md:gap-10">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="hover:opacity-70 transition-opacity duration-200 cursor-pointer"
              >
                {data.nav.about}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="hover:opacity-70 transition-opacity duration-200 cursor-pointer hidden sm:inline-block"
              >
                {data.nav.expertise}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="hover:opacity-70 transition-opacity duration-200 cursor-pointer"
              >
                {data.nav.projects}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('experience')}
                className="hover:opacity-70 transition-opacity duration-200 cursor-pointer"
              >
                {data.nav.experience}
              </button>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onContactClick}
                className="hover:opacity-70 transition-opacity duration-200 cursor-pointer"
              >
                {data.nav.contact}
              </button>

              {/* Language Switcher */}
              <button
                type="button"
                onClick={onToggleLang}
                aria-label="Toggle language"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer text-[#BBCCD7]"
              >
                <Languages className="w-3.5 h-3.5 text-blue-400" />
                <span>{lang === 'fr' ? 'EN' : 'FR'}</span>
              </button>
            </div>
          </nav>
        </header>
      </FadeIn>

      {/* 2. Availability Pill & Hero Heading */}
      <div className="w-full overflow-hidden text-center z-0 mt-2 sm:mt-2 md:-mt-2 flex flex-col items-center">
        {/* Availability Badge */}
        <FadeIn delay={0.08} y={-10} className="mb-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-[11px] sm:text-sm uppercase tracking-wider font-medium shadow-[0_0_20px_rgba(59,130,246,0.15)]">
            <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            <span>{data.hero.availability}</span>
          </div>
        </FadeIn>

        {/* Massive Hero Heading */}
        <FadeIn delay={0.15} y={40} className="w-full px-1">
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[10.5vw] sm:text-[10.5vw] md:text-[11vw] lg:text-[11.5vw]">
            {data.hero.greeting}
          </h1>
        </FadeIn>
      </div>

      {/* 3. Hero Portrait with Magnet effect */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[250px] sm:w-[330px] md:w-[400px] lg:w-[460px] top-[54%] -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-auto">
        <FadeIn delay={0.5} y={30} className="w-full flex justify-center">
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="w-full cursor-grab active:cursor-grabbing"
          >
            <img
              src="/assets/aistudio/image_01e457d7_transparent.png"
              alt="Mike Wilfried Tamba - 3D Portrait"
              className="w-full h-auto object-contain block select-none pointer-events-none drop-shadow-[0_20px_40px_rgba(0,0,0,0.75)]"
              loading="eager"
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* 4. Bottom bar */}
      <div className="w-full px-5 sm:px-8 md:px-12 pb-7 sm:pb-9 md:pb-11 flex justify-between items-end z-20 mt-auto">
        {/* Left: Tagline & quick contact badges */}
        <FadeIn delay={0.35} y={20} className="max-w-[190px] sm:max-w-[260px] md:max-w-[340px] flex-shrink-0">
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug mb-3"
            style={{ fontSize: 'clamp(0.72rem, 1.3vw, 1.25rem)' }}
          >
            {data.hero.tagline}
          </p>

          <div className="flex items-center gap-2 text-xs text-[#D7E2EA]/70">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span>Ermont (95) • Île-de-France</span>
            </span>
          </div>

          <div className="flex gap-2.5 mt-2.5">
            <a
              href="https://www.linkedin.com/in/mike-wilfried-tamba/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-[#D7E2EA] hover:text-white hover:bg-white/15 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/miketambaw-code"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-[#D7E2EA] hover:text-white hover:bg-white/15 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="mailto:miketambaw@gmail.com"
              aria-label="Send email"
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-[#D7E2EA] hover:text-white hover:bg-white/15 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </FadeIn>

        {/* Right: Contact & Download CV buttons */}
        <FadeIn delay={0.45} y={20} className="flex-shrink-0 flex flex-col sm:flex-row items-end sm:items-center gap-3">
          <button
            type="button"
            onClick={onDownloadCv}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA]/40 text-[#D7E2EA] hover:bg-white/10 transition-all duration-200 px-6 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-widest cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{data.hero.downloadCv}</span>
          </button>

          <ContactButton
            onClick={onContactClick}
            label={data.hero.contactMe}
          />
        </FadeIn>
      </div>
    </section>
  );
};

export default HeroSection;
