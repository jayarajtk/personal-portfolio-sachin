import React from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { Mail, Phone, Linkedin, Download, MapPin, Instagram, ArrowUpRight } from 'lucide-react';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';
import downloadResume from '../utils/downloadResume';

const CONTACT_CARDS = [
  { id: 'contact-email', label: 'Email', value: PERSONAL_INFO.email, href: SOCIAL_LINKS.email, icon: Mail },
  { id: 'contact-phone', label: 'Phone', value: PERSONAL_INFO.phone, href: SOCIAL_LINKS.phone, icon: Phone },
  { id: 'contact-linkedin', label: 'LinkedIn', value: PERSONAL_INFO.linkedin, href: SOCIAL_LINKS.linkedin, icon: Linkedin, external: true },
  { id: 'contact-instagram', label: 'Instagram', value: PERSONAL_INFO.instagram, href: SOCIAL_LINKS.instagram, icon: Instagram, external: true },
];

const ContactSection = () => (
  <section id="contact" className="section-padding">
    <div id="contact-container" className="container-max">
      <SectionHeader
        id="contact-title"
        eyebrow="Let's talk"
        title="Get In"
        highlight="Touch"
        subtitle="Reach out through any of these channels for training engagements, professional opportunities and collaborations."
      />

      <div id="contact-content" className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          {CONTACT_CARDS.map(({ id, label, value, href, icon: Icon, external }) => (
            <TiltCard
              key={id}
              as="a"
              id={id}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="reveal group block p-5"
              max={8}
            >
              <div className="depth-1 flex items-start justify-between gap-3">
                <span className="icon-bubble h-11 w-11 shrink-0">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-slate-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-600"
                  aria-hidden="true"
                />
              </div>
              <p className="depth-1 mt-4 text-sm text-slate-500">{label}</p>
              <p className="depth-1 break-all font-semibold text-slate-900">{value}</p>
            </TiltCard>
          ))}

          <div id="contact-location" className="glass-card reveal flex items-center gap-4 p-5 sm:col-span-2">
            <span className="icon-bubble h-11 w-11 shrink-0">
              <MapPin size={20} aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm text-slate-500">Location</p>
              <p className="font-semibold text-slate-900">{PERSONAL_INFO.location}</p>
            </div>
          </div>
        </div>

        <div id="download-resume-section" className="glass-ink reveal flex flex-col justify-center rounded-3xl p-8 text-center lg:text-left">
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
          <h3 id="download-resume-title" className="relative mb-3 text-2xl font-bold">Download My Resume</h3>
          <p id="download-resume-desc" className="relative mb-6 text-white/85">
            Get a comprehensive overview of my professional experience and qualifications.
          </p>
          <button
            id="download-resume-btn-contact"
            type="button"
            onClick={downloadResume}
            className="relative mx-auto inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-primary-700 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl lg:mx-0 lg:self-start"
          >
            <Download size={20} aria-hidden="true" />
            <span>Download Resume</span>
          </button>
        </div>
      </div>
    </div>
  </section>
);

export default ContactSection;
