import React from 'react';
import { FOCUS_AREAS } from '../data/portfolioData';
import { GraduationCap, Users, Laptop, TrendingUp } from 'lucide-react';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

const ICONS = { GraduationCap, Users, Laptop, TrendingUp };

const FocusAreasSection = () => (
  <section id="focus-areas" className="section-padding">
    <div id="focus-areas-container" className="container-max">
      <SectionHeader
        id="focus-areas-title"
        eyebrow="What I work on"
        title="Focus"
        highlight="Areas"
        subtitle="Key areas of expertise in developing comprehensive educational programs and student success initiatives."
      />

      <div id="focus-areas-grid" className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {FOCUS_AREAS.map((area, index) => {
          const Icon = ICONS[area.icon] || GraduationCap;
          return (
            <TiltCard key={area.title} id={`focus-area-card-${index}`} className="reveal p-7">
              <div className="depth-2">
                <div id={`focus-area-icon-${index}`} className="icon-bubble mb-5 h-14 w-14">
                  <Icon size={26} aria-hidden="true" />
                </div>
                <h3 id={`focus-area-title-${index}`} className="mb-3 text-lg font-bold text-slate-900">
                  {area.title}
                </h3>
                <p id={`focus-area-description-${index}`} className="leading-relaxed text-slate-600">
                  {area.description}
                </p>
              </div>
            </TiltCard>
          );
        })}
      </div>

      <div id="focus-areas-strategy" className="glass-ink reveal mt-12 rounded-3xl p-8 text-center md:p-10">
        <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
        <h3 id="focus-areas-strategy-title" className="relative mb-4 text-2xl font-bold">Career Background</h3>
        <p id="focus-areas-strategy-desc" className="relative mx-auto max-w-3xl text-lg text-white/85">
          Leveraging 3+ years of banking operations experience to build excellence in healthcare education
          and administration, bringing analytical rigor and operational efficiency to academic programs.
        </p>
      </div>
    </div>
  </section>
);

export default FocusAreasSection;
