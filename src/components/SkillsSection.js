import React, { useState } from 'react';
import { SKILLS } from '../data/portfolioData';
import { Award, Users, Briefcase, BookOpen, CheckCircle } from 'lucide-react';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

const SkillsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Categorize skills for better organization
  const skillCategories = {
    'Soft Skills': [
      'Soft Skills Training',
      'Communication',
      'Interpersonal Skills',
      'Presentation Skills',
      'Personality Development',
      'Confidence Building',
      'Active Listening',
      'Interview Preparation',
      'Resume Writing',
      'Email & Business Communication'
    ],
    'Core Expertise': [
      'Human Resource Management',
      'Hospital Administration',
      'Recruitment & Selection',
      'Training & Development',
      'Performance Management'
    ],
    'Operations': [
      'HR Operations',
      'Banking Operations',
      'Documentation & Record Management',
      'Process Improvement',
      'Compliance & KYC Verification'
    ],
    'Technical': [
      'Healthcare Information System (HIS)',
      'CRM Handling',
      'MS Excel, Word, PPT & Reporting'
    ],
    'Academic': [
      'Internship Coordination & Student Mentoring'
    ]
  };

  const getFilteredSkills = () => {
    if (selectedCategory === 'all') return SKILLS;
    return skillCategories[selectedCategory] || [];
  };

  const getIcon = (skill) => {
    if (skillCategories['Core Expertise'].includes(skill)) {
      return <Award className="text-primary-600" size={20} aria-hidden="true" />;
    } else if (skillCategories['Operations'].includes(skill)) {
      return <Briefcase className="text-primary-600" size={20} aria-hidden="true" />;
    } else if (skillCategories['Technical'].includes(skill)) {
      return <CheckCircle className="text-primary-600" size={20} aria-hidden="true" />;
    } else {
      return <BookOpen className="text-primary-600" size={20} aria-hidden="true" />;
    }
  };

  const summaryCards = [
    { icon: Users, title: 'HR Focus', description: 'Expertise in HR operations and management' },
    { icon: Briefcase, title: 'Operations', description: 'Strong background in banking & healthcare ops' },
    { icon: BookOpen, title: 'Academic', description: 'Experienced in training & development' },
    { icon: Award, title: 'Compliance', description: 'KYC and regulatory compliance expert' },
  ];

  const tabs = ['all', ...Object.keys(skillCategories)];

  return (
    <section id="skills" className="section-padding">
      <div className="container-max">
        <SectionHeader eyebrow="Toolkit" title="Professional" highlight="Skills" />

        {/* Category Filter */}
        <div className="reveal mb-12 flex justify-center">
          <div className="glass flex max-w-full gap-1 overflow-x-auto rounded-full p-1.5" role="group" aria-label="Filter skills by category">
            {tabs.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 md:px-5 ${
                    active
                      ? 'bg-gradient-to-r from-primary-600 to-violet-600 text-white shadow-md shadow-primary-600/30'
                      : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'
                  }`}
                >
                  {category === 'all' ? 'All Skills' : category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {getFilteredSkills().map((skill) => (
            <TiltCard key={skill} className="rounded-2xl px-5 py-4" max={10}>
              <div className="depth-1 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/70 shadow-sm">
                  {getIcon(skill)}
                </span>
                <h3 className="font-semibold text-slate-900">{skill}</h3>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Skills Summary */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {summaryCards.map(({ icon: Icon, title, description }) => (
            <TiltCard key={title} className="reveal p-7 text-center">
              <div className="depth-2">
                <div className="icon-bubble mx-auto mb-4 h-14 w-14">
                  <Icon size={26} aria-hidden="true" />
                </div>
                <h4 className="mb-2 text-lg font-bold text-slate-900">{title}</h4>
                <p className="text-slate-600">{description}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
