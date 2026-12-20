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
    // Generates a clean, formatted text/markdown resume for Mike Wilfried Tamba
    const cvContent = `=====================================================
MIKE WILFRIED TAMBA
Étudiant Ingénieur en Systèmes Électroniques Embarqués
ISTY (UVSQ) | Titulaire d'un BUT GEII
=====================================================

CONTACT & LOCALISATION :
• Email : miketambaw@gmail.com
• Téléphone : +33 6 09 76 46 95
• Localisation : Ermont (95), Île-de-France (Véhiculé)
• LinkedIn : https://www.linkedin.com/in/mike-wilfried-tamba/
• GitHub : https://github.com/miketambaw-code
• Disponibilité : Septembre 2026 pour un contrat d'alternance

PROFIL :
Passionné par les systèmes embarqués, l'IoT et les réseaux industriels,
je recherche activement une alternance pour mettre en pratique mes
compétences en C++, Python et conception de systèmes complexes.

FORMATION ACADÉMIQUE :
1. ISTY - Institut des Sciences et Techniques des Yvelines | CFAI MÉCAVENIR
   Diplôme d'Ingénieur, Systèmes Électroniques Embarqués (Sept. 2026 - Présent)
   Compétences : Systèmes embarqués, IoT, Réseaux industriels, C/C++, VHDL,
   Architecture microcontrôleur, FPGA, Systèmes temps réel, Supervision IHM,
   Robotique, Traitement du signal.

2. Université Sorbonne Paris Nord
   BUT Génie Électrique et Informatique Industrielle (GEII) (Sept. 2022 - Août 2025)
   Diplôme Obtenu.
   Compétences : VHDL, C++, I2C, Programmation temps réel, POO, SQL, Langage C.

3. Lycée Gustave Monod, Enghien-les-Bains
   Baccalauréat STI2D Spécialité SIN (Sept. 2019 - Juil. 2021)
   Diplôme Obtenu.

EXPÉRIENCES PROFESSIONNELLES :
1. Eneo Cameroun (Mai 2025 - Août 2025) — Stagiaire SCADA
   • Contribution à la conception d'un système de gestion de projet.
   • Intégration au sein de l'équipe SCADA : protocoles et procédures opérationnelles.
   • Raccordements électriques, techniques de mise à la terre et habilitation.

2. Maxdos Mobile, Lomé - Togo (Avril 2024 - Juin 2024) — Stagiaire Systèmes Embarqués
   • Développement d'un tracker GPS communicant (émission / réception).
   • Conception de la chaîne d'acquisition et intégration dans une base de données.

3. RATP (Juillet 2024 - Septembre 2024) — Agent d'Accueil
   • Accueil, information et orientation des voyageurs en station.
   • Gestion des flux et résolution d'imprévus en autonomie.

COMPÉTENCES CLÉS :
• Langages : C / C++ (85%), Python (80%), VHDL (70%), SQL (80%), HTML/CSS
• Embarqué & Matériel : ESP32, STM32, Arduino, I2C, SPI, UART, Capteurs (PT100, RFID, GPS)
• IoT & Réseaux : MQTT (TLS/SSL), TCP/IP, Modbus, IEC 61850, Node-RED, Docker, Linux (WSL2)
• Langues : Français (Maternelle), Anglais (Bilingue), Espagnol (Débutant)
=====================================================`;

    const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV_Mike_Wilfried_Tamba.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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
