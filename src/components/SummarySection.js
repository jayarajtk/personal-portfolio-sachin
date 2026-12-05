import React from 'react';
import { PROFESSIONAL_SUMMARY } from '../data/portfolioData';
import { User, Briefcase, Award, Quote } from 'lucide-react';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

const STATS = [
  { id: 'experience', icon: Briefcase, title: 'Experience', description: '5+ Years in Training, Education & Banking' },
  { id: 'expertise', icon: User, title: 'Expertise', description: 'Soft Skills, Interview Coaching & Personal Branding' },
  { id: 'focus', icon: Award, title: 'Focus', description: 'Developing Industry-Ready Professionals' },
];

const SummarySection = () => (
  <section id="summary" className="section-padding">
    <div id="summary-container" className="container-max">
      <SectionHeader id="summary-title" eyebrow="About" title="Professional" highlight="Summary" />

      <div id="summary-stats" className="mb-10 grid gap-6 md:grid-cols-3">
        {STATS.map(({ id, icon: Icon, title, description }) => (
          <TiltCard
            key={id}
            id={`summary-${id}`}
            className="reveal p-7 text-center"
          >
            <div className="depth-2">
              <div id={`summary-${id}-icon`} className="icon-bubble mx-auto mb-5 h-14 w-14">
                <Icon size={26} aria-hidden="true" />
              </div>
              <h3 id={`summary-${id}-title`} className="mb-2 text-xl font-bold text-slate-900">{title}</h3>
              <p id={`summary-${id}-desc`} className="text-slate-600">{description}</p>
            </div>
          </TiltCard>
        ))}
      </div>

      <div id="summary-content" className="glass-card reveal relative overflow-hidden p-8 md:p-12">
        <Quote className="absolute -right-2 -top-2 h-32 w-32 rotate-12 text-primary-500/10" aria-hidden="true" />
        <p id="summary-description" className="relative text-lg leading-relaxed text-slate-700 md:text-xl">
          {PROFESSIONAL_SUMMARY}
        </p>
      </div>
    </div>
  </section>
);

export default SummarySection;
