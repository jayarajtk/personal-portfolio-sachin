import React from 'react';
import { GALLERY_ITEMS } from '../data/portfolioData';
import { Building2, ChevronLeft, ChevronRight, Crown, Mic, Stethoscope, Users, Camera, MoveHorizontal } from 'lucide-react';
import SectionHeader from './SectionHeader';
import useInfiniteCarousel from '../hooks/useInfiniteCarousel';

const ICONS = { Building2, Crown, Mic, Stethoscope, Users };

// Gradient behind each highlight tile; full class strings so Tailwind keeps them.
const HUES = {
  indigo: 'from-primary-600 via-indigo-600 to-indigo-900',
  sky: 'from-sky-500 via-primary-600 to-indigo-900',
  violet: 'from-violet-500 via-purple-600 to-indigo-950',
  emerald: 'from-emerald-500 via-teal-600 to-slate-900',
  rose: 'from-rose-500 via-fuchsia-600 to-indigo-950',
};

const pad = (n) => String(n).padStart(2, '0');

const TileText = ({ item, index, total }) => (
  <div className="relative mt-auto p-6">
    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
      {pad(index + 1)} / {pad(total)} · {item.tag}
    </p>
    <h3 className="mb-2 text-xl font-bold leading-tight sm:text-2xl">{item.title}</h3>
    <p className="text-sm leading-relaxed text-white/80">{item.description}</p>
  </div>
);

const TileContent = ({ item, index, total }) => {
  if (item.image) {
    return (
      <>
        <img
          src={item.image}
          alt={item.alt || item.title}
          draggable="false"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: item.imagePosition || 'center' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" aria-hidden="true" />
        <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/15 backdrop-blur-md" aria-hidden="true">
          <Camera size={16} />
        </span>
        <TileText item={item} index={index} total={total} />
      </>
    );
  }

  const Icon = ICONS[item.icon] || Crown;
  return (
    <>
      <div className={`absolute inset-0 bg-gradient-to-br ${HUES[item.hue] || HUES.indigo}`} aria-hidden="true" />
      <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/20 blur-2xl" aria-hidden="true" />
      <Icon className="absolute -bottom-6 -right-6 h-40 w-40 text-white/10" strokeWidth={1.25} aria-hidden="true" />
      <span className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/30 bg-white/15 shadow-lg backdrop-blur-md" aria-hidden="true">
        <Icon size={22} />
      </span>
      <TileText item={item} index={index} total={total} />
    </>
  );
};

const GallerySection = () => {
  const total = GALLERY_ITEMS.length;
  const { activeIndex, stageRef, tileRefs, step, focusTile, onTileClick, stageHandlers } = useInfiniteCarousel(total);
  const active = GALLERY_ITEMS[activeIndex];

  return (
    <section id="gallery" className="section-padding overflow-x-clip">
      <div className="container-max">
        <SectionHeader
          id="gallery-title"
          eyebrow="Moments"
          title="Highlights &"
          highlight="Gallery"
          subtitle="Milestones from the classroom, the placement floor and beyond."
        />
      </div>

      <div
        ref={stageRef}
        role="group"
        aria-roledescription="carousel"
        aria-labelledby="gallery-title"
        tabIndex={0}
        className="relative mx-auto h-[calc(var(--tile-h,440px)+3rem)] max-w-7xl cursor-grab touch-pan-y select-none rounded-3xl outline-none [perspective:1400px] active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-primary-500"
        {...stageHandlers}
      >
        <div className="absolute inset-0 [transform-style:preserve-3d]">
          {GALLERY_ITEMS.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <article
                key={item.id}
                ref={(el) => {
                  tileRefs.current[index] = el;
                }}
                onClick={() => onTileClick(index)}
                aria-hidden={!isActive}
                className="absolute left-[calc(50%-var(--tile-w,320px)/2)] top-6 flex h-[var(--tile-h,420px)] w-[var(--tile-w,320px)] flex-col overflow-hidden rounded-[1.75rem] border border-white/25 text-white shadow-[0_30px_70px_rgba(30,27,75,0.35)] will-change-transform"
              >
                <TileContent item={item} index={index} total={total} />
                <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/20" aria-hidden="true" />
              </article>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {`Showing ${activeIndex + 1} of ${total}: ${active.title}`}
      </p>

      <div className="mt-6 flex justify-center px-4">
        <div className="glass flex items-center gap-2 rounded-full p-1.5 sm:gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous highlight"
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-white/70"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1.5" role="group" aria-label="Choose a highlight">
            {GALLERY_ITEMS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => focusTile(index)}
                aria-label={`Show ${item.title}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                className={`h-2 rounded-full transition-all duration-500 ${
                  index === activeIndex ? 'w-6 bg-gradient-to-r from-primary-600 to-violet-600' : 'w-2 bg-slate-400/50 hover:bg-slate-500/70'
                }`}
              />
            ))}
          </div>

          <span className="min-w-[3.5rem] text-center text-sm font-semibold tabular-nums text-slate-800" data-testid="gallery-counter">
            {pad(activeIndex + 1)} / {pad(total)}
          </span>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next highlight"
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-white/70"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
        <MoveHorizontal size={14} aria-hidden="true" />
        <span className="sm:hidden">Swipe to explore. It loops forever.</span>
        <span className="hidden sm:inline">Drag, swipe sideways on a trackpad or use the arrow keys. It loops forever.</span>
      </p>
    </section>
  );
};

export default GallerySection;
