import React from 'react';
import { WORK_EXPERIENCE } from '../data/portfolioData';
import { Briefcase, Calendar, Building } from 'lucide-react';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

const isCurrent = (period) => /present/i.test(period);

const ExperienceSection = () => (
  <section id="experience" className="section-padding">
    <div id="experience-container" className="container-max">
      <SectionHeader id="experience-title" eyebrow="Career" title="Work" highlight="Experience" />

      <div id="experience-timeline" className="relative">
        {/* Glowing timeline spine */}
        <div
          id="timeline-line"
          className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-primary-500 via-violet-400 to-transparent md:left-1/2 md:-translate-x-1/2"
          aria-hidden="true"
        />

        <ol id="experience-items" className="space-y-12">
          {WORK_EXPERIENCE.map((experience, index) => {
            const current = isCurrent(experience.period);
            return (
              <li
                key={`${experience.company}-${experience.title}`}
                id={`experience-item-${index}`}
                className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <span
                  id={`timeline-dot-${index}`}
                  className="absolute left-5 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center md:left-1/2"
                  aria-hidden="true"
                >
                  {current && <span className="absolute h-full w-full animate-ping rounded-full bg-primary-400/60 motion-reduce:animate-none" />}
                  <span className="relative h-3.5 w-3.5 rounded-full border-2 border-white bg-gradient-to-br from-primary-500 to-violet-500 shadow-lg shadow-primary-500/50" />
                </span>

                <div
                  id={`experience-card-${index}`}
                  className={`ml-12 w-full md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}
                >
                  <TiltCard id={`experience-card-content-${index}`} className="reveal p-6 md:p-7" max={6}>
                    <div className="depth-1">
                      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                        <div id={`experience-card-header-${index}`} className="flex items-center gap-3">
                          <span className="icon-bubble h-10 w-10 shrink-0 rounded-xl">
                            <Briefcase size={18} aria-hidden="true" />
                          </span>
                          <h3 id={`experience-job-title-${index}`} className="text-lg font-bold text-slate-900 md:text-xl">
                            {experience.title}
                          </h3>
                        </div>
                        {current && (
                          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-700">
                            Current
                          </span>
                        )}
                      </div>

                      <div className="mb-5 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                        <span id={`experience-company-${index}`} className="flex items-center gap-1.5 font-semibold text-slate-700">
                          <Building size={15} className="text-primary-600" aria-hidden="true" />
                          <span id={`experience-company-name-${index}`}>{experience.company}</span>
                        </span>
                        <span id={`experience-period-${index}`} className="flex items-center gap-1.5 text-slate-500">
                          <Calendar size={15} aria-hidden="true" />
                          <span id={`experience-period-text-${index}`}>{experience.period}</span>
                        </span>
                      </div>

                      <ul id={`experience-responsibilities-${index}`} className="space-y-2.5">
                        {experience.responsibilities.map((responsibility, idx) => (
                          <li key={responsibility} id={`responsibility-${index}-${idx}`} className="flex items-start gap-2.5 text-sm text-slate-600">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-primary-500 to-violet-500" aria-hidden="true" />
                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </TiltCard>
                </div>

                <div id={`experience-spacer-${index}`} className="hidden md:block md:w-1/2" aria-hidden="true" />
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  </section>
);

export default ExperienceSection;
