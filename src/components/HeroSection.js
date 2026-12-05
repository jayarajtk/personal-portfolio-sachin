import React from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS, HERO_HIGHLIGHTS } from '../data/portfolioData';
import { Download, Mail, Phone, Linkedin, MapPin, Instagram, Award, Users, Mic } from 'lucide-react';
import useTilt from '../hooks/useTilt';
import downloadResume from '../utils/downloadResume';

const HIGHLIGHT_ICONS = { Award, Users, Mic };

// Badge positions around the portrait, each floating at its own pace.
// On phones they stay inside the portrait (below the face) so nothing is cut off at the screen edge.
const BADGE_LAYOUT = [
  { className: 'left-1 top-[50%] sm:-left-12 sm:top-[30%]', delay: '0s' },
  { className: 'right-1 top-[66%] sm:-right-10 sm:top-[52%]', delay: '-2s' },
  { className: 'left-1 bottom-[5%] sm:-left-8 sm:bottom-[8%]', delay: '-4s' },
];

const CONTACT_LINKS = [
  { href: SOCIAL_LINKS.email, label: `Email ${PERSONAL_INFO.email}`, icon: Mail },
  { href: SOCIAL_LINKS.phone, label: `Call ${PERSONAL_INFO.phone}`, icon: Phone },
  { href: SOCIAL_LINKS.linkedin, label: 'LinkedIn profile', icon: Linkedin, external: true },
  { href: SOCIAL_LINKS.instagram, label: 'Instagram profile', icon: Instagram, external: true },
];

/**
 * 3D portrait: rotating rings at the back, a glass arch in the middle, the cut-out photo
 * in front (head breaking out of the arch), and floating glass badges closest to the viewer.
 * The whole stack tilts toward the pointer.
 */
const HeroPortrait = () => {
  const { ref, onPointerMove, onPointerLeave } = useTilt({ max: 8 });

  return (
    <div className="relative mx-auto w-[min(100%,22rem)] md:w-[min(100%,25rem)]">
      <div
        ref={ref}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="tilt relative aspect-[2/3]"
      >
        {/* Back layer: gyroscope rings around the head */}
        <div
          className="absolute -inset-x-[12%] top-[-4%] aspect-square"
          style={{ transform: 'translateZ(-60px)', transformStyle: 'preserve-3d' }}
          aria-hidden="true"
        >
          <div className="gyro relative h-full w-full">
            <span className="gyro-ring" />
            <span className="gyro-ring" />
            <span className="gyro-ring" />
          </div>
        </div>

        {/* Middle layer: glass arch */}
        <div
          className="glass-strong absolute inset-x-0 bottom-0 top-[22%] overflow-hidden rounded-b-[2.5rem] rounded-t-[11rem]"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary-300/50 via-indigo-200/40 to-violet-300/60" />
          <div className="absolute inset-x-8 top-6 h-24 rounded-full bg-white/50 blur-2xl" />
          <div className="photo-sheen absolute inset-0" />
        </div>

        {/* Front layer: cut-out portrait; scale offsets the perspective growth from translateZ */}
        <div
          className="absolute inset-0 overflow-hidden rounded-b-[2.5rem]"
          style={{ transform: 'translateZ(30px) scale(0.97)' }}
        >
          <img
            src={PERSONAL_INFO.profileCutout}
            alt={PERSONAL_INFO.name}
            width="843"
            height="1264"
            fetchpriority="high"
            className="absolute bottom-0 left-0 h-full w-full object-cover object-bottom drop-shadow-[0_20px_30px_rgba(30,27,75,0.25)]"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = PERSONAL_INFO.profileImage;
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-violet-300/50 to-transparent" aria-hidden="true" />
        </div>

        {/* Closest layer: floating glass badges */}
        {HERO_HIGHLIGHTS.map((item, index) => {
          const Icon = HIGHLIGHT_ICONS[item.icon] || Award;
          const layout = BADGE_LAYOUT[index % BADGE_LAYOUT.length];
          return (
            <div key={item.title} className={`absolute ${layout.className}`} style={{ transform: 'translateZ(80px)' }}>
              <div className="glass-strong float-y flex items-center gap-2.5 rounded-2xl py-2 pl-2 pr-3 sm:gap-3 sm:py-2.5 sm:pl-2.5 sm:pr-4" style={{ animationDelay: layout.delay }}>
                <span className="icon-bubble h-8 w-8 rounded-xl sm:h-9 sm:w-9">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="text-left leading-tight">
                  <span className="block text-xs font-bold text-slate-900 sm:text-sm">{item.title}</span>
                  <span className="block text-[11px] text-slate-500 sm:text-xs">{item.subtitle}</span>
                </span>
              </div>
            </div>
          );
        })}

        {/* Glass spheres for depth */}
        <span className="orb right-[2%] top-[14%] h-10 w-10" style={{ transform: 'translateZ(110px)' }} aria-hidden="true" />
        <span className="orb bottom-[30%] left-[-8%] h-6 w-6" style={{ transform: 'translateZ(-30px)', animationDelay: '-3s' }} aria-hidden="true" />
      </div>
    </div>
  );
};

const HeroSection = () => (
  <section id="home" className="relative flex min-h-screen items-center overflow-x-clip px-4 pb-12 pt-28 md:px-8 md:pb-20 md:pt-32 lg:px-16">
    <div className="container-max grid w-full items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="reveal space-y-8 text-center lg:text-left">
        <span className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-medium text-slate-700">
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          {PERSONAL_INFO.title}
        </span>

        <div className="space-y-5">
          <h1 id="hero-name" className="text-5xl font-extrabold leading-[1.05] text-slate-900 sm:text-6xl xl:text-7xl">
            Hi, I'm <br className="hidden sm:block" />
            <span className="text-gradient">{PERSONAL_INFO.name}</span>
          </h1>
          <p id="hero-title" className="mx-auto max-w-xl text-lg text-slate-600 md:text-xl lg:mx-0">
            {PERSONAL_INFO.tagline}
          </p>
        </div>

        <div className="flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
          <button id="download-resume-btn" type="button" onClick={downloadResume} className="btn-primary">
            <Download size={20} aria-hidden="true" />
            <span>Download Resume</span>
          </button>
          <a id="linkedin-profile-btn" href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="btn-glass">
            <Linkedin size={20} aria-hidden="true" />
            <span>LinkedIn Profile</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
          {CONTACT_LINKS.map(({ href, label, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-primary-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/80"
            >
              <Icon size={18} aria-hidden="true" />
            </a>
          ))}
          <span id="hero-location" className="glass inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-slate-600">
            <MapPin size={16} className="text-primary-600" aria-hidden="true" />
            {PERSONAL_INFO.location}
          </span>
        </div>
      </div>

      <HeroPortrait />
    </div>
  </section>
);

export default HeroSection;
