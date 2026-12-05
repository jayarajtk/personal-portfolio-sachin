import React from 'react';
import { EDUCATION } from '../data/portfolioData';
import { GraduationCap, Calendar, Building, Award, Star } from 'lucide-react';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

const EducationSection = () => (
  <section id="education" className="section-padding">
    <div id="education-container" className="container-max">
      <SectionHeader id="education-title" eyebrow="Learning" highlight="Education" />

      <div id="education-grid" className="grid gap-8 md:grid-cols-2">
        {EDUCATION.map((education, index) => (
          <TiltCard key={education.degree} id={`education-card-${index}`} className="reveal p-7 md:p-8">
            <div id={`education-card-content-${index}`} className="depth-1 flex items-start gap-5">
              <div id={`education-icon-${index}`} className="icon-bubble h-12 w-12 shrink-0">
                <GraduationCap size={24} aria-hidden="true" />
              </div>
              <div id={`education-details-${index}`} className="flex-1">
                <h3 id={`education-degree-${index}`} className="mb-3 text-xl font-bold text-slate-900">
                  {education.degree}
                </h3>

                <div id={`education-institution-${index}`} className="mb-2 flex items-center gap-2 text-slate-700">
                  <Building size={16} className="text-primary-600" aria-hidden="true" />
                  <span id={`education-institution-name-${index}`} className="font-medium">{education.institution}</span>
                </div>

                <div id={`education-year-${index}`} className="mb-4 flex items-center gap-2 text-sm text-slate-500">
                  <Calendar size={16} aria-hidden="true" />
                  <span id={`education-year-text-${index}`}>{education.year}</span>
                </div>

                {education.honors && (
                  <span
                    id={`education-honors-${index}`}
                    className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-3 py-1 text-sm font-semibold text-amber-700"
                  >
                    <Star size={14} aria-hidden="true" />
                    {education.honors}
                  </span>
                )}

                {education.achievements && (
                  <ul id={`education-achievements-${index}`} className="space-y-2">
                    {education.achievements.map((achievement, idx) => (
                      <li key={achievement} id={`achievement-${index}-${idx}`} className="flex items-center gap-2 text-sm text-slate-600">
                        <Award size={14} className="shrink-0 text-primary-600" aria-hidden="true" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </TiltCard>
        ))}
      </div>

      <div className="glass-ink reveal mt-12 rounded-3xl p-8 text-center md:p-10">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
        <h3 className="relative mb-4 text-2xl font-bold">Academic Excellence</h3>
        <p className="relative mx-auto max-w-3xl text-lg text-white/85">
          Strong foundation in business administration and technology management,
          complemented by specialized expertise in healthcare administration and human resource management.
        </p>
      </div>
    </div>
  </section>
);

export default EducationSection;
