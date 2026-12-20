import React from 'react';
import { X, ExternalLink, Github, Cpu, Layers, CheckCircle, Download } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onContactClick: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onContactClick,
}) => {
  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md transition-all duration-300"
    >
      <div className="relative w-full max-w-4xl bg-[#121316] border-2 border-[#D7E2EA]/30 rounded-3xl p-6 sm:p-8 text-[#D7E2EA] shadow-[0_20px_60px_rgba(0,0,0,0.95)] max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          type="button"
          aria-label="Close project modal"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#D7E2EA] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex flex-col gap-2 mb-6 pr-10">
          <div className="flex items-center gap-3">
            <span className="text-3xl font-black text-[#D7E2EA]">
              {project.number}
            </span>
            <span className="px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/20 text-blue-300 text-xs uppercase tracking-widest font-semibold">
              {project.category}
            </span>
          </div>
          <h2
            id="project-modal-title"
            className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide"
          >
            {project.title}
          </h2>
          <p className="text-sm text-[#D7E2EA]/80 mt-1 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Image Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl overflow-hidden bg-black/40 border border-white/10 h-48 sm:h-56">
              <img
                src={project.col1Img1}
                alt={`${project.title} 1`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden bg-black/40 border border-white/10 h-48 sm:h-56">
              <img
                src={project.col1Img2}
                alt={`${project.title} 2`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden bg-black/40 border border-white/10 h-full min-h-[300px]">
            <img
              src={project.col2Img}
              alt={`${project.title} key visual`}
              className="w-full h-full object-cover min-h-[300px]"
            />
          </div>
        </div>

        {/* Key Features & Architecture */}
        <div className="mb-6 p-5 rounded-2xl bg-white/[0.03] border border-white/5">
          <h4 className="text-xs uppercase tracking-wider text-blue-400 font-semibold mb-3">
            Points Clés & Architecture
          </h4>
          <div className="space-y-2">
            {project.features.map((feat, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D7E2EA]/90">
                <CheckCircle className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-white/5 border border-white/10 text-[#D7E2EA] text-xs rounded-full font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
          <div className="flex gap-4">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors uppercase tracking-wider"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Voir la simulation en ligne</span>
              </a>
            )}
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors uppercase tracking-wider"
              >
                <Github className="w-4 h-4" />
                <span>Dépôt GitHub</span>
              </a>
            )}
            {project.documentUrl && (
              <a
                href={project.documentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors uppercase tracking-wider"
              >
                <Download className="w-4 h-4" />
                <span>Documentation PDF</span>
              </a>
            )}
          </div>

          <div className="flex gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => {
                onClose();
                onContactClick();
              }}
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-full border border-[#D7E2EA] text-[#D7E2EA] font-medium text-xs uppercase tracking-widest hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
            >
              Échanger à propos de ce projet
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-full bg-white text-black font-medium text-xs uppercase tracking-widest hover:bg-white/90 transition-colors cursor-pointer"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
