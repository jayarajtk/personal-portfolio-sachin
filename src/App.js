import React from 'react';
import HeroSection from './components/HeroSection';
import ChapterOverview from './components/ChapterOverview';
import SummarySection from './components/SummarySection';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import FocusAreasSection from './components/FocusAreasSection';
// import AchievementsSection from './components/AchievementsSection'; // Hidden for now
import SkillsSection from './components/SkillsSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import Navigation from './components/Navigation';
import AuroraBackground from './components/AuroraBackground';
import useReveal from './hooks/useReveal';
import { PERSONAL_INFO } from './data/portfolioData';
import './index.css';

function App() {
  useReveal();

  return (
    <div className="relative isolate min-h-screen">
      <AuroraBackground />
      <Navigation />
      <main>
        <HeroSection />
        <ChapterOverview />
        <SummarySection />
        <ExperienceSection />
        <EducationSection />
        <FocusAreasSection />
        {/* <AchievementsSection /> */}
        <SkillsSection />
        <GallerySection />
        <ContactSection />
      </main>
      <footer className="px-4 pb-28 pt-6 md:pb-10">
        <div className="glass container-max rounded-full px-6 py-4 text-center text-sm text-slate-600">
          &copy; {new Date().getFullYear()} {process.env.REACT_APP_NAME || PERSONAL_INFO.name}. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
