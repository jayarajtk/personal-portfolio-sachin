import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Home, User, Briefcase, GraduationCap, Target, Sparkles, Camera, Mail, Download } from 'lucide-react';
import useActiveSection from '../hooks/useActiveSection';
import downloadResume from '../utils/downloadResume';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'summary', label: 'About', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'focus-areas', label: 'Focus', icon: Target },
  { id: 'skills', label: 'Skills', icon: Sparkles },
  { id: 'gallery', label: 'Gallery', icon: Camera },
  { id: 'contact', label: 'Contact', icon: Mail },
];

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) element.scrollIntoView({ behavior: 'smooth' });
};

/** Thin gradient bar at the top of the viewport showing how far the page has been read. */
const ScrollProgress = () => {
  const barRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-1" aria-hidden="true">
      <div
        ref={barRef}
        className="h-full origin-left bg-gradient-to-r from-primary-500 via-indigo-500 to-violet-500"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
};

const Brand = () => (
  <button
    type="button"
    onClick={() => scrollToSection('home')}
    className="flex items-center gap-2.5"
    aria-label="Sachin Lal C P, back to top"
  >
    <span className="icon-bubble h-9 w-9 text-sm font-extrabold">SL</span>
    <span className="hidden font-bold text-slate-900 lg:inline">Sachin Lal</span>
  </button>
);

const DesktopNav = ({ activeId }) => {
  const itemRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const el = itemRefs.current[activeId];
    if (!el) return undefined;
    const measure = () => setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    measure();
    // Re-measure when the button's size changes: web fonts finishing loading, or the nav
    // switching from hidden (phone) to shown (desktop).
    if (typeof window.ResizeObserver !== 'function') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeId]);

  return (
    <div className="relative hidden items-center md:flex">
      <span
        className="absolute inset-y-0 rounded-full bg-gradient-to-r from-primary-600 to-violet-600 shadow-md shadow-primary-600/30 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ left: indicator.left, width: indicator.width }}
        aria-hidden="true"
      />
      {NAV_ITEMS.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            ref={(el) => {
              itemRefs.current[item.id] = el;
            }}
            onClick={() => scrollToSection(item.id)}
            aria-current={active ? 'true' : undefined}
            className={`relative z-10 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-300 lg:px-4 ${
              active ? 'text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
};

/** Thumb-reachable bottom dock on phones; the active item expands to show its label. */
const MobileDock = ({ activeId }) => (
  <nav
    aria-label="Sections"
    className="glass-strong fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-0.5 rounded-full p-1.5 min-[400px]:gap-1 md:hidden"
  >
    {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
      const active = id === activeId;
      return (
        <button
          key={id}
          type="button"
          onClick={() => scrollToSection(id)}
          aria-label={label}
          aria-current={active ? 'true' : undefined}
          className={`flex h-11 items-center justify-center gap-1.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            active
              ? 'bg-gradient-to-r from-primary-600 to-violet-600 px-3 text-white shadow-md shadow-primary-600/30 min-[400px]:px-3.5'
              : 'w-9 text-slate-600 min-[400px]:w-10'
          }`}
        >
          <Icon size={18} aria-hidden="true" />
          {/* Label only where there is room: 8 icons plus a label overflow phones under 400px wide */}
          {active && <span className="hidden text-xs font-semibold min-[400px]:inline">{label}</span>}
        </button>
      );
    })}
  </nav>
);

const Navigation = () => {
  const activeId = useActiveSection(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <ScrollProgress />
      <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-5">
        <nav
          id="main-navigation"
          aria-label="Main"
          className={`flex w-full max-w-5xl items-center justify-between gap-3 rounded-full px-2.5 py-2 transition-all duration-500 ${
            scrolled ? 'glass-strong' : 'glass'
          }`}
        >
          <Brand />
          <DesktopNav activeId={activeId} />
          <button type="button" onClick={downloadResume} className="btn-primary px-4 py-2 text-sm">
            <Download size={16} aria-hidden="true" />
            <span>Resume</span>
          </button>
        </nav>
      </header>
      <MobileDock activeId={activeId} />
    </>
  );
};

export default Navigation;
