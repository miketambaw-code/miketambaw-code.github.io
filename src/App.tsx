import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, MoveRight } from 'lucide-react';
import { ReactNode, useRef } from 'react';

type FadeInProps = {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
};

export const FadeIn = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className = '',
  as: Component = 'div',
}: FadeInProps) => {
  const MotionComponent = motion[Component as keyof typeof motion] ?? motion.div;

  return (
    <MotionComponent
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </MotionComponent>
  );
};

type MagnetProps = {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
};

export const Magnet = ({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className = '',
}: MagnetProps) => {
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const elem = ref.current;
    if (!elem) return;

    const rect = elem.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = event.clientX - centerX;
    const dy = event.clientY - centerY;

    const withinPadding =
      Math.abs(event.clientX - centerX) < rect.width / 2 + padding &&
      Math.abs(event.clientY - centerY) < rect.height / 2 + padding;

    if (!withinPadding) {
      elem.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    const translateX = dx / strength;
    const translateY = dy / strength;
    elem.style.transition = activeTransition;
    elem.style.transform = `translate3d(${translateX}px, ${translateY}px, 0)`;
  };

  const handleMouseLeave = () => {
    const elem = ref.current;
    if (!elem) return;
    elem.style.transition = inactiveTransition;
    elem.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ willChange: 'transform' }}
    >
      {children}
    </div>
  );
};

type AnimatedTextProps = {
  text: string;
  className?: string;
};

export const AnimatedText = ({ text, className = '' }: AnimatedTextProps) => {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  const characters = Array.from(text);

  return (
    <p ref={ref} className={className}>
      {characters.map((char, index) => {
        const opacity = useTransform(
          scrollYProgress,
          [0, 1],
          [0.2, 1],
          { clamp: false }
        );

        return (
          <motion.span
            key={`${char}-${index}`}
            style={{
              opacity: opacity,
              display: char === ' ' ? 'inline-block' : 'inline-block',
              transform: char === ' ' ? 'translateY(0)' : 'none',
            }}
            className="relative"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        );
      })}
    </p>
  );
};

export const ContactButton = () => (
  <motion.a
    href="mailto:jack@studio.com"
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className="inline-flex items-center justify-center overflow-hidden rounded-full border border-white/10 bg-[linear-gradient(123deg,_#18011F_7%,_#B600A8_37%,_#7621B0_72%,_#BE4C00_100%)] px-8 py-3 text-xs font-medium uppercase tracking-[0.22em] text-white shadow-[0px_4px_4px_rgba(181,1,167,0.25)] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base"
    style={{
      boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
      outline: '2px solid rgba(255,255,255,0.7)',
      outlineOffset: '-3px',
    }}
  >
    Contact Me
  </motion.a>
);

export const LiveProjectButton = () => (
  <motion.button
    type="button"
    whileHover={{ backgroundColor: 'rgba(215,226,234,0.08)' }}
    className="inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-[0.2em] text-[#D7E2EA] sm:px-10 sm:py-3.5 sm:text-base"
  >
    Live Project
  </motion.button>
);

export const ArrowLink = ({ className = '' }: { className?: string }) => (
  <span className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 ${className}`}>
    <ArrowUpRight className="h-4 w-4 text-white" />
  </span>
);

export const MarqueeRow = ({ images, direction, startX }: { images: string[]; direction: 'right' | 'left'; startX: number }) => {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const { scrollY } = useScroll();

  const transformX = useTransform(
    scrollY,
    [0, 7000],
    direction === 'right' ? [startX - 200, startX + 200] : [startX + 200, startX - 200],
  );

  return (
    <div ref={rowRef} className="overflow-hidden">
      <motion.div className="marquee-track flex gap-3" style={{ x: transformX }}>
        {[...images, ...images, ...images].map((image, index) => (
          <img
            key={`${image}-${index}`}
            src={image}
            alt="Motion showcase"
            loading="lazy"
            className="h-[270px] w-[420px] rounded-2xl object-cover"
          />
        ))}
      </motion.div>
    </div>
  );
};

export const services = [
  {
    number: '01',
    title: '3D Modeling',
    description:
      'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.',
  },
  {
    number: '02',
    title: 'Rendering',
    description:
      'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.',
  },
  {
    number: '03',
    title: 'Motion Design',
    description:
      'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.',
  },
  {
    number: '04',
    title: 'Branding',
    description:
      'Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence.',
  },
  {
    number: '05',
    title: 'Web Design',
    description:
      'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.',
  },
];

export const projectData = [
  {
    number: '01',
    category: 'Client',
    name: 'Nextlevel Studio',
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
    ],
  },
  {
    number: '02',
    category: 'Personal',
    name: 'Aura Brand Identity',
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
    ],
  },
  {
    number: '03',
    category: 'Client',
    name: 'Solaris Digital',
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
    ],
  },
];

export const marqueeImages = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
];

export default function App() {
  const mainRef = useRef<HTMLDivElement | null>(null);
  const marqueeRef = useRef<HTMLElement | null>(null);
  const projectsRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress: projectProgress } = useScroll({
    target: projectsRef,
    offset: ['start end', 'end start'],
  });

  return (
    <div ref={mainRef} className="min-h-screen overflow-x-clip bg-[#0C0C0C] text-[#D7E2EA]">
      <section className="relative h-screen overflow-x-clip bg-[#0C0C0C]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),_transparent_48%)]" />

        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0 }}
          className="relative z-20 flex items-center justify-between px-6 pt-6 text-[#D7E2EA] md:px-10 md:pt-8"
        >
          <div className="h-2 w-2 rounded-full bg-[#D7E2EA] opacity-80" />
          <div className="flex flex-1 items-center justify-between gap-6 px-3 md:px-10">
            {['About', 'Price', 'Projects', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm font-medium uppercase tracking-[0.22em] text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
              >
                {link}
              </a>
            ))}
          </div>
        </motion.nav>

        <div className="relative z-20 flex h-[calc(100%-88px)] flex-col justify-between px-5 pb-7 pt-2 sm:px-8 md:px-10 md:pb-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-6 overflow-hidden md:-mt-5"
          >
            <h1 className="hero-heading w-full whitespace-nowrap text-[14vw] font-black uppercase leading-none tracking-[-0.06em] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]">
              Hi, i&apos;m jack
            </h1>
          </motion.div>

          <div className="flex items-end justify-between gap-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="max-w-[160px] text-[clamp(0.75rem,1.4vw,1.5rem)] font-light uppercase leading-snug tracking-[0.16em] text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]"
            >
              a 3d creator driven by crafting striking and unforgettable projects
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              <ContactButton />
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 sm:top-auto sm:bottom-0 sm:translate-y-0"
        >
          <Magnet className="flex items-center justify-center" padding={150} strength={3}>
            <img
              src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
              alt="Jack portrait"
              className="w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px]"
            />
          </Magnet>
        </motion.div>
      </section>

      <section ref={marqueeRef as any} className="bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40">
        <div className="space-y-3">
          <MarqueeRow images={marqueeImages.slice(0, 11)} direction="right" startX={-120} />
          <MarqueeRow images={marqueeImages.slice(11)} direction="left" startX={120} />
        </div>
      </section>

      <section id="about" className="relative min-h-screen px-5 py-20 sm:px-8 md:px-10">
        <motion.img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt="Moon icon"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '50px', amount: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute left-[1%] top-[4%] w-[120px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]"
        />
        <motion.img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt="3D object"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '50px', amount: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute bottom-[8%] left-[3%] w-[100px] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]"
        />
        <motion.img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt="Lego icon"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '50px', amount: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute right-[1%] top-[4%] w-[120px] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]"
        />
        <motion.img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt="3D group"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '50px', amount: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute bottom-[8%] right-[3%] w-[130px] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]"
        />

        <div className="relative z-10 flex min-h-screen flex-col items-center justify-center gap-10 text-center sm:gap-14 md:gap-16">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '50px', amount: 0 }}
            transition={{ duration: 0.7, delay: 0, ease: [0.25, 0.1, 0.25, 1] }}
            className="hero-heading text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-[-0.08em]"
          >
            About me
          </motion.h2>

          <AnimatedText
            text="With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!"
            className="max-w-[560px] text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-[#D7E2EA]"
          />

          <div className="mt-4 flex items-center justify-center">
            <ContactButton />
          </div>
        </div>
      </section>

      <section id="price" className="rounded-t-[40px] bg-white px-5 py-20 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32">
        <h2 className="mb-16 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-[-0.08em] sm:mb-20 md:mb-28">
          Services
        </h2>

        <div className="mx-auto max-w-5xl">
          {services.map((service, index) => (
            <FadeIn key={service.title} delay={index * 0.1} x={0} y={24} className="border-t border-[rgba(12,12,12,0.15)] py-8 sm:py-10 md:py-12">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-8">
                <div className="text-[clamp(3rem,10vw,140px)] font-black leading-none">{service.number}</div>
                <div className="flex-1">
                  <h3 className="text-[clamp(1rem,2.2vw,2.1rem)] font-medium uppercase tracking-[0.04em]">
                    {service.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] font-light leading-relaxed text-[#0C0C0C]/60">
                    {service.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section id="projects" ref={projectsRef as any} className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] sm:-mt-12 sm:rounded-t-[50px] md:-mt-14 md:rounded-t-[60px]">
        <div className="px-5 pb-20 pt-12 sm:px-8 sm:pt-16 md:px-10 md:pt-20">
          <div className="mb-10 text-center sm:mb-14 md:mb-20">
            <h2 className="hero-heading text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-[-0.08em]">
              Project
            </h2>
          </div>

          <div className="relative h-[240vh]">
            {projectData.map((project, index) => {
              const targetScale = 1 - (projectData.length - 1 - index) * 0.03;
              const scale = useTransform(projectProgress, [0.15 + index * 0.2, 0.7 + index * 0.2], [1, targetScale]);

              return (
                <motion.article
                  key={project.name}
                  style={{
                    scale,
                    top: `${index * 28}px`,
                    y: index === 0 ? 0 : 0,
                  }}
                  className="sticky top-24 h-[85vh] rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:top-24 sm:rounded-[50px] sm:p-6 md:top-32 md:rounded-[60px] md:p-8"
                >
                  <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div className="flex items-center gap-4">
                        <div className="text-[clamp(3rem,10vw,140px)] font-black leading-none text-[#D7E2EA]">{project.number}</div>
                        <div className="text-xs uppercase tracking-[0.3em] text-[#D7E2EA]/80">{project.category}</div>
                      </div>

                      <div className="flex items-center justify-between gap-4 md:gap-6">
                        <h3 className="text-xl font-medium uppercase tracking-[0.04em] text-[#D7E2EA] sm:text-2xl md:text-3xl">
                          {project.name}
                        </h3>
                        <LiveProjectButton />
                      </div>
                    </div>

                    <div className="project-card-grid grid gap-4 md:gap-6">
                      <div className="grid gap-4">
                        <img
                          src={project.images[0]}
                          alt={`${project.name} screenshot one`}
                          className="h-[clamp(130px,16vw,230px)] w-full rounded-[40px] border border-[#D7E2EA]/30 object-cover sm:rounded-[50px] md:rounded-[60px]"
                        />
                        <img
                          src={project.images[1]}
                          alt={`${project.name} screenshot two`}
                          className="h-[clamp(160px,22vw,340px)] w-full rounded-[40px] border border-[#D7E2EA]/30 object-cover sm:rounded-[50px] md:rounded-[60px]"
                        />
                      </div>

                      <img
                        src={project.images[2]}
                        alt={`${project.name} main screenshot`}
                        className="h-full min-h-[340px] w-full rounded-[40px] border border-[#D7E2EA]/30 object-cover sm:rounded-[50px] md:rounded-[60px]"
                      />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-[#0C0C0C] px-5 pb-10 pt-10 text-center sm:px-8 md:px-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6">
          <h3 className="hero-heading text-[clamp(2.5rem,7vw,5rem)] font-black uppercase leading-none tracking-[-0.08em]">
            Let&apos;s build your next vision.
          </h3>
          <p className="max-w-2xl text-sm font-light uppercase tracking-[0.18em] text-[#D7E2EA]/80 sm:text-base">
            Available for branding, visual storytelling, and 3D experiences.
          </p>
          <div className="flex items-center justify-center gap-4">
            <ContactButton />
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/70 px-6 py-3 text-sm font-medium uppercase tracking-[0.2em] text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10"
            >
              About <MoveRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
