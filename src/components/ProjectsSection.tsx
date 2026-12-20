import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import FadeIn from './FadeIn';
import LiveProjectButton from './LiveProjectButton';
import { calculateCardScale, calculateCardTopOffset } from '../utils/portfolioMath';
import { ProjectItem, PortfolioLocaleData } from '../data/portfolioData';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  buttonLabel: string;
  onPreview: (project: ProjectItem) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  totalCards,
  buttonLabel,
  onPreview,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const targetScale = calculateCardScale(totalCards, index);
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const topOffset = calculateCardTopOffset(index);

  return (
    <div
      ref={containerRef}
      className="h-[85vh] sm:h-[90vh] flex items-start justify-center sticky top-20 sm:top-24 md:top-32"
      style={{
        top: `calc(5rem + ${topOffset}px)`,
      }}
    >
      <motion.div
        style={{ scale }}
        className="w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.95)] overflow-hidden"
      >
        {/* Top row: Number, category label, project name, Live Project button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8 pb-4 border-b border-[#D7E2EA]/20">
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Number */}
            <span
              className="font-black text-[#D7E2EA] leading-none select-none flex-shrink-0"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 95px)' }}
            >
              {project.number}
            </span>

            {/* Category label and project title */}
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm font-medium tracking-widest uppercase text-blue-400">
                {project.category}
              </span>
              <h3 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-medium uppercase text-[#D7E2EA] tracking-wide">
                {project.title}
              </h3>
            </div>
          </div>

          <div className="self-end sm:self-center flex items-center gap-3">
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-white/20 text-[#D7E2EA] hover:text-white hover:bg-white/10 transition-colors"
                title="GitHub Repository"
                aria-label="GitHub Repository"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            <LiveProjectButton
              label={buttonLabel}
              onClick={() => {
                if (project.demoUrl) {
                  window.open(project.demoUrl, '_blank', 'noopener,noreferrer');
                } else {
                  onPreview(project);
                }
              }}
            />
          </div>
        </div>

        {/* Bottom row: Two-column image grid (40% left, 60% right) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 w-full items-stretch">
          {/* Left Column (40% width): 2 stacked images */}
          <div className="md:col-span-5 flex flex-col gap-4 sm:gap-6">
            <div
              className="w-full overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#16171a] cursor-pointer group relative"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
              onClick={() => onPreview(project)}
            >
              <img
                src={project.col1Img1}
                alt={`${project.title} preview 1`}
                className="w-full h-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4 sm:p-5 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs uppercase tracking-wider text-white font-medium flex items-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Détails & Architecture</span>
                </span>
              </div>
            </div>

            <div
              className="w-full overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#16171a] cursor-pointer group relative"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
              onClick={() => onPreview(project)}
            >
              <img
                src={project.col1Img2}
                alt={`${project.title} preview 2`}
                className="w-full h-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4 sm:p-5 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs uppercase tracking-wider text-white font-medium flex items-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Détails & Architecture</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column (60% width): 1 tall image */}
          <div
            className="md:col-span-7 flex overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#16171a] cursor-pointer group min-h-[300px] relative"
            onClick={() => onPreview(project)}
          >
            <img
              src={project.col2Img}
              alt={`${project.title} highlight`}
              className="w-full h-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-6 sm:p-8">
              <div className="flex flex-wrap gap-2 mb-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs rounded-full font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-[#D7E2EA]/90 line-clamp-2">
                {project.description}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

interface ProjectsSectionProps {
  data: PortfolioLocaleData;
  onPreview: (project: ProjectItem) => void;
  onContactClick: () => void;
  onDownloadCv: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  data,
  onPreview,
  onContactClick,
  onDownloadCv,
}) => {
  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 relative pt-20 sm:pt-28 md:pt-36 pb-20 px-4 sm:px-6 md:px-8 select-none"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Heading: "Project" using .hero-heading gradient */}
        <FadeIn delay={0} y={40} className="w-full text-center mb-16 sm:mb-20 md:mb-28">
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.8rem, 11vw, 150px)' }}
          >
            {data.projects.title}
          </h2>
          <p className="text-sm sm:text-base text-[#D7E2EA]/60 uppercase tracking-widest mt-4">
            {data.projects.subtitle}
          </p>
        </FadeIn>

        {/* Sticky Stacking Project Cards */}
        <div className="flex flex-col relative">
          {data.projects.items.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              totalCards={data.projects.items.length}
              buttonLabel={data.projects.liveProject}
              onPreview={onPreview}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
