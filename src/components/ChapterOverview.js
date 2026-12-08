import React from 'react';
import { ArrowRight, Briefcase, Camera, GraduationCap, Mail, Sparkles, Target, User } from 'lucide-react';
import { BRANCH_COUNT, EDUCATION, FOCUS_AREAS, GALLERY_ITEMS, SKILLS, WORK_EXPERIENCE } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import Carousel3D, { TILE_HUES, padIndex } from './Carousel3D';

const allHonours = EDUCATION.every((entry) => entry.honors);

// One card per page section. Counts come from the portfolio data so the cards stay in step with the content.
export const CHAPTERS = [
  {
    id: 'summary',
    title: 'About',
    icon: User,
    hue: 'indigo',
    fact: '5+ yrs',
    factLabel: 'in training, education & banking',
    headline: 'Soft Skills Trainer & Personal Branding Mentor',
  },
  {
    id: 'experience',
    title: 'Experience',
    icon: Briefcase,
    hue: 'sky',
    fact: String(WORK_EXPERIENCE.length),
    factLabel: 'roles, from banking to faculty leadership',
    headline: `${WORK_EXPERIENCE[0].title} · ${BRANCH_COUNT} branches`,
  },
  {
    id: 'education',
    title: 'Education',
    icon: GraduationCap,
    hue: 'violet',
    fact: allHonours ? '1st class' : String(EDUCATION.length),
    factLabel: allHonours ? 'honours in every degree' : 'degrees',
    headline: 'M.Voc, Technology & Management Consulting · CUSAT',
  },
  {
    id: 'focus-areas',
    title: 'Focus Areas',
    icon: Target,
    hue: 'emerald',
    fact: String(FOCUS_AREAS.length),
    factLabel: 'areas of focus',
    headline: 'Developing industry-ready professionals',
  },
  {
    id: 'skills',
    title: 'Skills',
    icon: Sparkles,
    hue: 'rose',
    fact: String(SKILLS.length),
    factLabel: 'professional skills',
    headline: 'Communication, interview coaching & personal branding',
  },
  {
    id: 'gallery',
    title: 'Gallery',
    icon: Camera,
    hue: 'indigo',
    fact: String(GALLERY_ITEMS.length),
    factLabel: 'highlights to explore',
    headline: 'Milestones from the classroom and the placement floor',
  },
  {
    id: 'contact',
    title: 'Contact',
    icon: Mail,
    hue: 'sky',
    fact: 'Resume',
    factLabel: 'ready to download',
    headline: "Let's work together",
  },
];

const openChapter = (chapter) => {
  const section = document.getElementById(chapter.id);
  if (section) section.scrollIntoView({ behavior: 'smooth' });
};

const ChapterCard = ({ chapter, index, active }) => {
  const Icon = chapter.icon;
  return (
    <>
      <div className={`absolute inset-0 bg-gradient-to-br ${TILE_HUES[chapter.hue]}`} aria-hidden="true" />
      <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/20 blur-2xl" aria-hidden="true" />
      <Icon className="absolute -bottom-8 -right-8 h-44 w-44 text-white/10" strokeWidth={1.25} aria-hidden="true" />

      <div className="relative flex items-center justify-between p-6">
        <span className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/30 bg-white/15 backdrop-blur-md">
            <Icon size={18} aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold">{chapter.title}</span>
        </span>
        <span className="text-xs font-semibold tabular-nums text-white/60">
          {padIndex(index + 1)} / {padIndex(CHAPTERS.length)}
        </span>
      </div>

      <div className="relative mt-auto p-6">
        <p className="text-5xl font-extrabold leading-none tracking-tight sm:text-6xl">{chapter.fact}</p>
        <p className="mt-2 text-sm text-white/75">{chapter.factLabel}</p>
        <p className="mt-5 text-lg font-bold leading-snug">{chapter.headline}</p>
        <span
          className={`mt-5 hidden items-center gap-1.5 rounded-full sm:inline-flex border border-white/30 bg-white/15 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md transition-opacity duration-300 ${
            active ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        >
          Open section <ArrowRight size={14} />
        </span>
      </div>
    </>
  );
};

/** "At a glance" carousel near the top of the page: a preview card per section that jumps to it. */
const ChapterOverview = () => (
  <section id="overview" className="section-padding overflow-x-clip">
    <div className="container-max">
      <SectionHeader
        id="overview-title"
        eyebrow="At a glance"
        title="Explore the"
        highlight="Portfolio"
        subtitle="Flip through the chapters, then open the one you want to read."
      />
    </div>

    <Carousel3D
      items={CHAPTERS}
      itemNoun="chapter"
      labelledBy="overview-title"
      counterTestId="overview-counter"
      onActivate={openChapter}
      activateLabel={(chapter) => (
        <>
          Open {chapter.title} <ArrowRight size={16} aria-hidden="true" />
        </>
      )}
      renderTile={(chapter, index, { active }) => <ChapterCard chapter={chapter} index={index} active={active} />}
      hint={
        <>
          <span className="sm:hidden">Swipe to flip through, tap the front card to open it.</span>
          <span className="hidden sm:inline">Drag or use the arrow keys to flip through. Click the front card or press Enter to open it.</span>
        </>
      }
    />
  </section>
);

export default ChapterOverview;
