import React, { useState, useCallback } from 'react';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactModal from './components/ContactModal';
import ProjectModal from './components/ProjectModal';
import { PORTFOLIO_DATA, ProjectItem } from './data/portfolioData';

export default function App() {
  const [lang, setLang] = useState<'fr' | 'en'>('fr');
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const data = PORTFOLIO_DATA[lang];

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'fr' ? 'en' : 'fr'));
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleOpenContact = useCallback(() => {
    setIsContactOpen(true);
  }, []);

  const handleCloseContact = useCallback(() => {
    setIsContactOpen(false);
  }, []);

  const handlePreviewProject = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const handleDownloadCv = useCallback(() => {
    const link = document.createElement('a');
    link.href = '/files/TAMBA_MIKE_WILFRIED_SEE_95.pdf';
    link.download = 'CV_Mike_Wilfried_Tamba.pdf';
    link.target = '_blank';
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  return (
    <div
      className="w-full bg-[#0C0C0C] text-[#D7E2EA] min-h-screen relative font-sans"
      style={{ overflowX: 'clip' }}
    >
      {/* 1. Hero Section */}
      <HeroSection
        data={data}
        lang={lang}
        onToggleLang={handleToggleLang}
        onContactClick={handleOpenContact}
        onDownloadCv={handleDownloadCv}
        onNavigate={handleNavigate}
      />

      {/* 2. About Section */}
      <AboutSection
        data={data}
        onContactClick={handleOpenContact}
        onDownloadCv={handleDownloadCv}
      />

      {/* 4. Services / Expertise Section */}
      <ServicesSection data={data} />

      {/* 5. Projects Section */}
      <ProjectsSection
        data={data}
        onPreview={handlePreviewProject}
        onContactClick={handleOpenContact}
        onDownloadCv={handleDownloadCv}
      />

      {/* 6. Formation, Expérience & Compétences Section */}
      <ExperienceSection
        data={data}
        onContactClick={handleOpenContact}
        onDownloadCv={handleDownloadCv}
      />

      {/* Modals */}
      <ContactModal
        isOpen={isContactOpen}
        lang={lang}
        onClose={handleCloseContact}
      />

      <ProjectModal
        project={selectedProject}
        onClose={handleCloseProject}
        onContactClick={handleOpenContact}
      />
    </div>
  );
}
