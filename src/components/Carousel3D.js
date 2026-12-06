import React from 'react';
import { ChevronLeft, ChevronRight, MoveHorizontal } from 'lucide-react';
import useInfiniteCarousel from '../hooks/useInfiniteCarousel';

const pad = (n) => String(n).padStart(2, '0');

// Gradient behind coloured tiles; full class strings so Tailwind keeps them.
export const TILE_HUES = {
  indigo: 'from-primary-600 via-indigo-600 to-indigo-900',
  sky: 'from-sky-500 via-primary-600 to-indigo-900',
  violet: 'from-violet-500 via-purple-600 to-indigo-950',
  emerald: 'from-emerald-500 via-teal-600 to-slate-900',
  rose: 'from-rose-500 via-fuchsia-600 to-indigo-950',
};

/**
 * Endless 3D carousel stage with its glass control bar (previous / dots / counter / next).
 * Shared by the chapter overview and the highlights gallery; each supplies its own tile art.
 *
 * @param items        objects with at least `id` and `title`
 * @param renderTile   (item, index, { active }) => tile contents
 * @param onActivate   optional (item, index) => void, called when the centred tile is clicked
 * @param itemNoun     word used in control labels, e.g. "highlight" → "Next highlight"
 * @param activateLabel optional (item) => button text; adds a button that runs onActivate for the centred tile
 */
const Carousel3D = ({ items, renderTile, onActivate, activateLabel, itemNoun, labelledBy, counterTestId, hint }) => {
  const total = items.length;
  const { activeIndex, stageRef, tileRefs, step, focusTile, onTileClick, stageHandlers } = useInfiniteCarousel(total);
  const active = items[activeIndex];

  return (
    <>
      <div
        ref={stageRef}
        role="group"
        aria-roledescription="carousel"
        aria-labelledby={labelledBy}
        tabIndex={0}
        className="relative mx-auto h-[calc(var(--tile-h,440px)+3rem)] max-w-7xl cursor-grab touch-pan-y select-none rounded-3xl outline-none [perspective:1400px] active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-primary-500"
        {...stageHandlers}
        onKeyDown={(event) => {
          stageHandlers.onKeyDown(event);
          if (event.key === 'Enter' && onActivate) onActivate(active, activeIndex);
        }}
      >
        {/* pointer-events-none: this flat layer sits in front of the side tiles (pushed back in 3D) and would swallow their clicks */}
        <div className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]">
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <article
                key={item.id}
                ref={(el) => {
                  tileRefs.current[index] = el;
                }}
                onClick={() => onTileClick(index, onActivate && (() => onActivate(item, index)))}
                aria-hidden={!isActive}
                className={`pointer-events-auto absolute left-[calc(50%-var(--tile-w,320px)/2)] top-6 flex h-[var(--tile-h,420px)] w-[var(--tile-w,320px)] flex-col overflow-hidden rounded-[1.75rem] border border-white/25 text-white shadow-[0_30px_70px_rgba(30,27,75,0.35)] will-change-transform ${
                  isActive && onActivate ? 'cursor-pointer' : ''
                }`}
              >
                {renderTile(item, index, { active: isActive })}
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
            aria-label={`Previous ${itemNoun}`}
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-white/70"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1.5" role="group" aria-label={`Choose a ${itemNoun}`}>
            {items.map((item, index) => (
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

          <span className="min-w-[3.5rem] text-center text-sm font-semibold tabular-nums text-slate-800" data-testid={counterTestId}>
            {pad(activeIndex + 1)} / {pad(total)}
          </span>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label={`Next ${itemNoun}`}
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-white/70"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      {onActivate && activateLabel && (
        <div className="mt-4 flex justify-center">
          <button type="button" onClick={() => onActivate(active, activeIndex)} className="btn-primary px-5 py-2.5 text-sm">
            {activateLabel(active)}
          </button>
        </div>
      )}

      {hint && (
        <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
          <MoveHorizontal size={14} aria-hidden="true" />
          {hint}
        </p>
      )}
    </>
  );
};

export const padIndex = pad;
export default Carousel3D;
