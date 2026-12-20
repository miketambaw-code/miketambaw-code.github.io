export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  features: string[];
  sourceUrl?: string;
  demoUrl?: string;
  col1Img1: string;
  col1Img2: string;
  col2Img: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  position: string;
  period: string;
  description: string;
  skills: string[];
}

export interface SkillItem {
  name: string;
  level: number;
  category?: string;
}

export interface LanguageItem {
  language: string;
  level: string;
}

export interface PortfolioLocaleData {
  nav: {
    about: string;
    expertise: string;
    projects: string;
    experience: string;
    contact: string;
  };
  hero: {
    availability: string;
    greeting: string;
    name: string;
    subtitle: string;
    education: string;
    tagline: string;
    downloadCv: string;
    contactMe: string;
    location: string;
    age: string;
  };
  about: {
    title: string;
    animatedBio: string;
    contactButton: string;
    quickStats: { label: string; value: string }[];
  };
  services: {
    title: string;
    items: {
      id: string;
      name: string;
      description: string;
      technologies: string[];
    }[];
  };
  projects: {
    title: string;
    subtitle: string;
    liveProject: string;
    sourceCode: string;
    items: ProjectItem[];
  };
  experienceSection: {
    title: string;
    subtitle: string;
    academicTitle: string;
    professionalTitle: string;
    education: EducationItem[];
    experience: ExperienceItem[];
  };
  skillsSection: {
    title: string;
    subtitle: string;
    bars: SkillItem[];
    domains: {
      title: string;
      description: string;
      icon: string;
    }[];
  };
  languagesSection: {
    title: string;
    languages: LanguageItem[];
    interestsTitle: string;
    interests: string[];
  };
  cta: {
    title: string;
    subtitle: string;
    button: string;
    downloadCv: string;
  };
}

export const PORTFOLIO_DATA: Record<'fr' | 'en', PortfolioLocaleData> = {
  fr: {
    nav: {
      about: 'À propos',
      expertise: 'Expertise',
      projects: 'Projets',
      experience: 'Parcours',
      contact: 'Contact',
    },
    hero: {
      availability: 'Disponible en Septembre 2026 pour une alternance',
      greeting: "Salut, c'est Mike",
      name: 'Mike Wilfried Tamba',
      subtitle: 'Étudiant Ingénieur en Systèmes Électroniques Embarqués',
      education: "ISTY, École d'ingénieurs (UVSQ) | Titulaire d'un BUT GEII",
      tagline: 'un ingénieur systèmes embarqués axé sur l’iot, le scada et les architectures temps réel',
      downloadCv: 'Télécharger CV',
      contactMe: 'Me Contacter',
      location: 'Ermont, Île-de-France, France',
      age: '23 ans • Véhiculé',
    },
    about: {
      title: 'À propos',
      animatedBio:
        "Passionné par les systèmes embarqués, l'IoT et les réseaux industriels, je poursuis mon cursus d'ingénieur à l'ISTY après un BUT GEII. Fort de mes réalisations en supervision SCADA et en conception de systèmes connectés, je recherche une alternance pour concevoir des technologies fiables, optimisées et audacieuses. Bâtissons ensemble l'industrie de demain !",
      contactButton: 'Me contacter',
      quickStats: [
        { label: "Années d'études sup", value: '5+' },
        { label: 'Projets industriels', value: '12+' },
        { label: 'Microcontrôleurs & IoT', value: '100%' },
        { label: 'Disponibilité', value: 'Sept. 2026' },
      ],
    },
    services: {
      title: 'Expertise',
      items: [
        {
          id: '01',
          name: 'Systèmes Embarqués & Microcontrôleurs',
          description:
            'Développement bas-niveau en C/C++ sur architectures ESP32, STM32, Arduino et microprocesseurs. Programmation temps réel, interruptions et gestion des bus I2C, SPI et UART.',
          technologies: ['C / C++', 'ESP32', 'FreeRTOS', 'I2C/SPI'],
        },
        {
          id: '02',
          name: 'SCADA & Supervision Industrielle',
          description:
            'Conception de systèmes de supervision temps réel, développement d’IHM synoptiques et intégration de protocoles industriels stricts (Modbus TCP/RTU, IEC 61850) appliqués aux réseaux de distribution.',
          technologies: ['SCADA', 'Modbus', 'IEC 61850', 'IHM'],
        },
        {
          id: '03',
          name: 'IoT & Réseaux Industriels',
          description:
            'Architectures communicantes connectées, transmission télémétrique sécurisée via MQTT avec cryptage TLS/SSL, déploiements Node-RED et protocoles de communication TCP/IP robustes.',
          technologies: ['MQTT', 'TLS/SSL', 'Node-RED', 'TCP/IP'],
        },
        {
          id: '04',
          name: 'Électronique, Capteurs & Acquisition',
          description:
            'Conception de chaînes d’acquisition de précision, conditionnement du signal avec pont de Wheatstone (capteurs PT100), RFID, récepteurs GPS et instrumentation de laboratoire.',
          technologies: ['PT100', 'Pont de Wheatstone', 'RFID', 'GPS'],
        },
        {
          id: '05',
          name: 'Conception Numérique & DevOps',
          description:
            'Description matérielle VHDL sur FPGA, conteneurisation Docker, administration Linux (WSL2), sécurisation pare-feu et bases de données relationnelles SQL.',
          technologies: ['VHDL', 'FPGA', 'Docker', 'Linux', 'SQL'],
        },
      ],
    },
    projects: {
      title: 'Projets',
      subtitle: 'Sélection de réalisations en systèmes embarqués, IoT et supervision industrielle',
      liveProject: 'Simulation',
      sourceCode: 'Code Source',
      items: [
        {
          id: 'scada-reseau-electrique',
          number: '01',
          title: 'SCADA Réseau de Distribution Électrique',
          category: 'Eneo Cameroun • SCADA',
          tags: ['SCADA', 'IEC 61850', 'Modbus', 'Cybersécurité', 'IHM'],
          description:
            'Conception et implémentation d’une solution SCADA complète pour superviser un réseau électrique en temps réel, incluant l’intégration multi-protocoles et un synoptique dynamique avec simulateur interactif en ligne.',
          features: [
            'Supervision temps réel et alertes automatiques',
            'Intégration protocoles Modbus et IEC 61850',
            'Simulation synoptique interactive déployée',
          ],
          sourceUrl: 'https://github.com/miketambaw-code/SCADA-pour-R-seau-de-Distribution-lectrique',
          demoUrl: 'https://stageeneoscada.w3spaces.com/',
          col1Img1:
            'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
          col1Img2:
            'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
          col2Img:
            'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: 'acquisition-iot-pt100',
          number: '02',
          title: 'Chaîne d’Acquisition IoT avec Capteur PT100',
          category: 'Systèmes Embarqués • IoT',
          tags: ['ESP32', 'C++', 'Capteur PT100', 'MQTT', 'TLS/SSL'],
          description:
            'Conception matérielle et logicielle d’une chaîne de mesure de température de haute précision, du pont de Wheatstone à la transmission télémétrique sécurisée via MQTT chiffré TLS/SSL sur microcontrôleur ESP32.',
          features: [
            'Conditionnement analogique et amplification du signal',
            'Communication IoT sécurisée avec certificats SSL',
            'Programmation bas-niveau en C++ temps réel',
          ],
          sourceUrl: 'https://github.com/miketambaw-code',
          col1Img1:
            'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=1200&q=80',
          col1Img2:
            'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1200&q=80',
          col2Img:
            'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: 'rfid-securise',
          number: '03',
          title: 'Contrôle d’Accès RFID Sécurisé',
          category: 'Sécurité • Réseaux IoT',
          tags: ['ESP32', 'RFID', 'MQTT', 'Cybersécurité', 'Web'],
          description:
            'Système autonome de contrôle d’accès physique avec lecteur RFID et ESP32. Architecture réseau multi-lecteurs communicante via broker MQTT sécurisé et tableau de bord de supervision en direct.',
          features: [
            'Validation matérielle rapide et contrôle physique',
            'Architecture distribuée multi-lecteurs',
            'Journalisation sécurisée et visualisation en temps réel',
          ],
          sourceUrl: 'https://github.com/miketambaw-code',
          col1Img1:
            'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
          col1Img2:
            'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
          col2Img:
            'https://images.unsplash.com/photo-1510519138171-c70d76b6408a?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: 'plateforme-collaborative-docker',
          number: '04',
          title: 'Plateforme Collaborative Docker & WSL2',
          category: 'DevOps • Administration Réseau',
          tags: ['Docker', 'Linux WSL2', 'OpenProject', 'Réseau'],
          description:
            'Déploiement d’une instance sécurisée d’OpenProject via Docker Compose sous Linux WSL2. Configuration de passerelles réseau, pont WSL2/Windows, règles pare-feu et scripts d’automatisation.',
          features: [
            'Conteneurisation et reproductibilité complète',
            'Règles de sécurité réseau et isolation',
            'Automatisation de sauvegardes et maintenance',
          ],
          sourceUrl: 'https://github.com/miketambaw-code',
          col1Img1:
            'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=1200&q=80',
          col1Img2:
            'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80',
          col2Img:
            'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=1200&q=80',
        },
      ],
    },
    experienceSection: {
      title: 'Parcours & Expériences',
      subtitle: 'Formation académique rigoureuse et stages en environnement industriel',
      academicTitle: 'Formation Académique',
      professionalTitle: 'Expériences Professionnelles',
      education: [
        {
          institution: 'ISTY — Institut des Sciences et Techniques des Yvelines | CFAI MÉCAVENIR',
          degree: 'Diplôme d’Ingénieur, Systèmes Électroniques Embarqués',
          period: 'sept. 2026 - Présent',
          description:
            'Spécialisation avancée en architectures embarquées, IoT, réseaux industriels et systèmes temps réel.',
          skills: [
            'Systèmes embarqués',
            'IoT',
            'Réseaux industriels',
            'C/C++',
            'VHDL / FPGA',
            'Temps réel',
            'Robotique',
            'Traitement du signal',
          ],
        },
        {
          institution: 'Université Sorbonne Paris Nord',
          degree: 'BUT Génie Électrique et Informatique Industrielle (GEII)',
          period: 'sept. 2022 - août 2025',
          description:
            'Diplôme obtenu. Acquisition d’une expertise théorique et pratique approfondie en électronique, microcontrôleurs et informatique industrielle.',
          skills: ['VHDL', 'C++', 'I2C / SPI', 'Temps réel', 'POO', 'SQL', 'Langage C'],
        },
        {
          institution: 'Lycée Gustave Monod, Enghien-les-Bains',
          degree: 'Baccalauréat STI2D, Spécialité SIN (Systèmes d’Information et Numérique)',
          period: 'sept. 2019 - juil. 2021',
          description: 'Diplôme obtenu avec mention.',
          skills: ['Électronique', 'Informatique industrielle', 'Développement durable'],
        },
      ],
      experience: [
        {
          company: 'Eneo Cameroun',
          position: 'Stagiaire SCADA',
          period: 'Mai 2025 - Août 2025',
          description:
            'Contribution à la conception d’un système de gestion de projet. Intégration au sein de l’équipe SCADA : formation sur les protocoles et procédures opérationnelles. Raccordements électriques, mise à la terre et processus d’habilitation électrique.',
          skills: ['SCADA', 'Gestion de projet', 'Protocoles industriels', 'Habilitation électrique'],
        },
        {
          company: 'Maxdos Mobile, Lomé - Togo',
          position: 'Stagiaire en Systèmes Embarqués',
          period: 'Avril 2024 - Juin 2024',
          description:
            'Développement complet d’un tracker GPS communicant (émission et réception). Conception de la chaîne d’acquisition et intégration dans une base de données distante pour la télématique.',
          skills: ['Tracker GPS', 'Développement embarqué C++', 'Base de données', 'Acquisition'],
        },
        {
          company: 'RATP',
          position: 'Agent d’Accueil',
          period: 'Juillet 2024 - Septembre 2024',
          description:
            'Accueil, orientation et guidage des voyageurs en station. Gestion autonome des flux passagers et résolution des imprévus terrain.',
          skills: ['Communication', 'Gestion des flux', 'Autonomie'],
        },
      ],
    },
    skillsSection: {
      title: 'Compétences Techniques',
      subtitle: 'Maîtrise des technologies matérielles et logicielles de l’embarqué',
      bars: [
        { name: 'Systèmes Embarqués (ESP32, Arduino)', level: 90 },
        { name: 'C / C++', level: 85 },
        { name: 'Python', level: 80 },
        { name: 'Réseaux & IoT (MQTT, TCP/IP)', level: 80 },
        { name: 'SQL & Bases de données', level: 80 },
        { name: 'VHDL & Conception FPGA', level: 70 },
      ],
      domains: [
        {
          title: 'Électronique Embarquée',
          description:
            'Conception de cartes et chaînes d’acquisition analogique/numérique. Programmation bas niveau sur microcontrôleurs (ESP32, Arduino) en C/C++.',
          icon: 'Cpu',
        },
        {
          title: 'IoT & Réseaux Industriels',
          description:
            'Mise en place de flux MQTT sécurisés (TLS/SSL), administration système Linux (Docker, pare-feu) et télémétrie distante.',
          icon: 'Wifi',
        },
        {
          title: 'SCADA & Supervision',
          description:
            'Développement d’IHM opérationnelles, intégration de protocoles industriels (Modbus, IEC 61850) et monitoring en temps réel.',
          icon: 'Monitor',
        },
      ],
    },
    languagesSection: {
      title: 'Langues',
      languages: [
        { language: 'Français', level: 'Langue maternelle' },
        { language: 'Anglais', level: 'Bilingue' },
        { language: 'Espagnol', level: 'Débutant' },
      ],
      interestsTitle: 'Centres d’intérêt',
      interests: ['Sport & Musculation', 'Musique', 'Lecture', 'Cinéma', 'Nouvelles Technologies'],
    },
    cta: {
      title: 'Travaillons ensemble !',
      subtitle:
        'Disponible dès Septembre 2026 pour un contrat d’alternance en Systèmes Embarqués (rythme école / entreprise). Échangeons sur vos projets !',
      button: 'Envoyer un message',
      downloadCv: 'Télécharger mon CV (PDF)',
    },
  },
  en: {
    nav: {
      about: 'About',
      expertise: 'Expertise',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
    },
    hero: {
      availability: 'Available in September 2026 for an Apprenticeship',
      greeting: "Hi, i'm mike",
      name: 'Mike Wilfried Tamba',
      subtitle: 'Embedded Electronic Systems Engineering Student',
      education: 'ISTY School of Engineering (UVSQ) | BTech in EEIC',
      tagline: 'an embedded systems engineer driven by iot, scada and real-time architectures',
      downloadCv: 'Download CV',
      contactMe: 'Contact Me',
      location: 'Ermont, Île-de-France, France',
      age: '23 years old • Driving license & car',
    },
    about: {
      title: 'About me',
      animatedBio:
        'Passionate about embedded systems, IoT, and industrial networks, I am currently pursuing an engineering degree at ISTY following a BTech in Electrical Engineering. With hands-on experience in SCADA supervision and connected system design, I am seeking an apprenticeship starting September 2026 to develop robust, optimized hardware and software solutions. Let’s build something incredible together!',
      contactButton: 'Contact me',
      quickStats: [
        { label: 'Higher Education Years', value: '5+' },
        { label: 'Industrial Projects', value: '12+' },
        { label: 'Microcontrollers & IoT', value: '100%' },
        { label: 'Availability', value: 'Sept. 2026' },
      ],
    },
    services: {
      title: 'Expertise',
      items: [
        {
          id: '01',
          name: 'Embedded Systems & Microcontrollers',
          description:
            'Low-level C/C++ development on ESP32, STM32, Arduino and microprocessors. Real-time programming, hardware interrupts, and bus protocols (I2C, SPI, UART).',
          technologies: ['C / C++', 'ESP32', 'FreeRTOS', 'I2C/SPI'],
        },
        {
          id: '02',
          name: 'SCADA & Industrial Supervision',
          description:
            'Design of real-time monitoring systems, synoptic HMI development, and rigorous industrial protocol integration (Modbus TCP/RTU, IEC 61850) for electrical grid management.',
          technologies: ['SCADA', 'Modbus', 'IEC 61850', 'HMI'],
        },
        {
          id: '03',
          name: 'IoT & Industrial Networking',
          description:
            'Connected telemetry architectures, secure data transmission via MQTT with TLS/SSL encryption, Node-RED orchestrations, and robust TCP/IP communications.',
          technologies: ['MQTT', 'TLS/SSL', 'Node-RED', 'TCP/IP'],
        },
        {
          id: '04',
          name: 'Electronics, Sensors & Data Acquisition',
          description:
            'Precision acquisition chains, Wheatstone bridge signal conditioning (PT100 sensors), RFID access readers, GPS modules, and laboratory instrumentation.',
          technologies: ['PT100', 'Wheatstone Bridge', 'RFID', 'GPS'],
        },
        {
          id: '05',
          name: 'Digital Design & DevOps',
          description:
            'VHDL hardware description on FPGA chips, Docker containerization, Linux WSL2 administration, firewall security rules, and relational SQL databases.',
          technologies: ['VHDL', 'FPGA', 'Docker', 'Linux', 'SQL'],
        },
      ],
    },
    projects: {
      title: 'Projects',
      subtitle: 'Curated projects in embedded systems, IoT, and industrial monitoring',
      liveProject: 'Simulation',
      sourceCode: 'Source Code',
      items: [
        {
          id: 'scada-reseau-electrique',
          number: '01',
          title: 'SCADA for Electrical Distribution Network',
          category: 'Eneo Cameroon • SCADA',
          tags: ['SCADA', 'IEC 61850', 'Modbus', 'Cybersecurity', 'HMI'],
          description:
            'Design and implementation of a complete SCADA supervision system for an electrical distribution grid, including multi-protocol communication and an interactive online simulation.',
          features: [
            'Real-time monitoring and automated alerts',
            'Modbus & IEC 61850 protocol integration',
            'Interactive synoptic web simulation deployed live',
          ],
          sourceUrl: 'https://github.com/miketambaw-code/SCADA-pour-R-seau-de-Distribution-lectrique',
          demoUrl: 'https://stageeneoscada.w3spaces.com/',
          col1Img1:
            'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
          col1Img2:
            'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
          col2Img:
            'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: 'acquisition-iot-pt100',
          number: '02',
          title: 'IoT Acquisition Chain with PT100 Sensor',
          category: 'Embedded Systems • IoT',
          tags: ['ESP32', 'C++', 'PT100 Sensor', 'MQTT', 'TLS/SSL'],
          description:
            'Hardware and software design of a high-precision temperature measurement chain, from the Wheatstone bridge to encrypted MQTT TLS/SSL data transmission on ESP32.',
          features: [
            'Analog signal conditioning and amplification',
            'Secure IoT telemetry with SSL certificates',
            'Low-level C++ real-time firmware',
          ],
          sourceUrl: 'https://github.com/miketambaw-code',
          col1Img1:
            'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=1200&q=80',
          col1Img2:
            'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1200&q=80',
          col2Img:
            'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: 'rfid-securise',
          number: '03',
          title: 'Secure RFID Access Control',
          category: 'Security • IoT Networks',
          tags: ['ESP32', 'RFID', 'MQTT', 'Cybersecurity', 'Web'],
          description:
            'Standalone physical access control system using an RFID reader and ESP32. Distributed multi-reader network communicating over secure MQTT with real-time web dashboard.',
          features: [
            'Rapid hardware credential validation',
            'Multi-reader network architecture',
            'Secure event logging and live visualization',
          ],
          sourceUrl: 'https://github.com/miketambaw-code',
          col1Img1:
            'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
          col1Img2:
            'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
          col2Img:
            'https://images.unsplash.com/photo-1510519138171-c70d76b6408a?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: 'plateforme-collaborative-docker',
          number: '04',
          title: 'Docker & WSL2 Collaborative Platform',
          category: 'DevOps • Network Administration',
          tags: ['Docker', 'Linux WSL2', 'OpenProject', 'Networking'],
          description:
            'Deployment of a secure OpenProject instance using Docker Compose under Linux WSL2. Advanced networking bridging, firewall security rules, and automated backups.',
          features: [
            'Full containerization and reproducibility',
            'Network security policies and isolation',
            'Automated maintenance scripts',
          ],
          sourceUrl: 'https://github.com/miketambaw-code',
          col1Img1:
            'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=1200&q=80',
          col1Img2:
            'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80',
          col2Img:
            'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=1200&q=80',
        },
      ],
    },
    experienceSection: {
      title: 'Education & Career',
      subtitle: 'Rigorous engineering foundation and real-world industrial experience',
      academicTitle: 'Academic Background',
      professionalTitle: 'Work Experience',
      education: [
        {
          institution: 'ISTY — Institute of Science and Technology of Yvelines | CFAI MÉCAVENIR',
          degree: 'Master of Engineering, Embedded Electronic Systems',
          period: 'Sept. 2026 - Present',
          description:
            'Advanced specialization in embedded architectures, IoT, industrial networking, and real-time systems.',
          skills: [
            'Embedded Systems',
            'IoT',
            'Industrial Networks',
            'C/C++',
            'VHDL / FPGA',
            'Real-Time',
            'Robotics',
            'Signal Processing',
          ],
        },
        {
          institution: 'Sorbonne Paris Nord University',
          degree: 'University Bachelor of Technology in Electrical Engineering & Industrial Computing',
          period: 'Sept. 2022 - Aug. 2025',
          description:
            'Graduated. Deep practical and theoretical proficiency in electronics, microcontrollers, and industrial computing.',
          skills: ['VHDL', 'C++', 'I2C / SPI', 'Real-time', 'OOP', 'SQL', 'C Language'],
        },
        {
          institution: 'Gustave Monod High School, Enghien-les-Bains',
          degree: 'French Baccalaureate in Industrial Science & Technology (STI2D, SIN)',
          period: 'Sept. 2019 - Jul. 2021',
          description: 'Graduated with honors in Information and Digital Systems.',
          skills: ['Electronics', 'Industrial Computing', 'Sustainable Development'],
        },
      ],
      experience: [
        {
          company: 'Eneo Cameroon',
          position: 'SCADA Intern',
          period: 'May 2025 - Aug. 2025',
          description:
            'Contributed to the design of a project management system. SCADA team integration: operational procedures, electrical connections, grounding methods, and electrical safety certification.',
          skills: ['SCADA', 'Project Management', 'Industrial Protocols', 'Electrical Safety'],
        },
        {
          company: 'Maxdos Mobile, Lomé - Togo',
          position: 'Embedded Systems Intern',
          period: 'April 2024 - June 2024',
          description:
            'End-to-end development of a bidirectional GPS tracker. Designed the acquisition chain and integrated real-time data into a remote monitoring database.',
          skills: ['GPS Tracker', 'Embedded C++', 'Database', 'Acquisition'],
        },
        {
          company: 'RATP',
          position: 'Station Welcome Agent',
          period: 'July 2024 - Sept. 2024',
          description:
            'Traveler assistance, orientation, and passenger flow management in station. Autonomous conflict resolution.',
          skills: ['Communication', 'Customer Service', 'Autonomy'],
        },
      ],
    },
    skillsSection: {
      title: 'Technical Skills',
      subtitle: 'Hardware, firmware, and software competencies',
      bars: [
        { name: 'Embedded Systems (ESP32, Arduino)', level: 90 },
        { name: 'C / C++', level: 85 },
        { name: 'Python', level: 80 },
        { name: 'Networking & IoT (MQTT, TCP/IP)', level: 80 },
        { name: 'SQL & Databases', level: 80 },
        { name: 'VHDL & FPGA Design', level: 70 },
      ],
      domains: [
        {
          title: 'Embedded Electronics',
          description:
            'Analog & digital acquisition boards design. Low-level microcontroller programming (ESP32, Arduino) in C/C++.',
          icon: 'Cpu',
        },
        {
          title: 'IoT & Industrial Networks',
          description:
            'Secure MQTT pipelines (TLS/SSL), Linux system administration (Docker, firewalls), and remote telemetry.',
          icon: 'Wifi',
        },
        {
          title: 'SCADA & Supervision',
          description:
            'Industrial HMI design, protocol implementation (Modbus, IEC 61850), and real-time infrastructure monitoring.',
          icon: 'Monitor',
        },
      ],
    },
    languagesSection: {
      title: 'Languages',
      languages: [
        { language: 'French', level: 'Native' },
        { language: 'English', level: 'Bilingual' },
        { language: 'Spanish', level: 'Beginner' },
      ],
      interestsTitle: 'Interests',
      interests: ['Fitness & Sports', 'Music', 'Reading', 'Cinema', 'Emerging Tech'],
    },
    cta: {
      title: "Let's Work Together!",
      subtitle:
        'Available starting September 2026 for an Embedded Systems apprenticeship. Feel free to reach out to discuss your projects and opportunities!',
      button: 'Send a Message',
      downloadCv: 'Download Resume (PDF)',
    },
  },
};
