import React from 'react';
import { GALLERY_ITEMS } from '../data/portfolioData';
import { Building2, Crown, Mic, Stethoscope, Users, Camera } from 'lucide-react';
import SectionHeader from './SectionHeader';
import Carousel3D, { TILE_HUES as HUES, padIndex as pad } from './Carousel3D';

const ICONS = { Building2, Crown, Mic, Stethoscope, Users };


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

const GallerySection = () => (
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

    <Carousel3D
      items={GALLERY_ITEMS}
      itemNoun="highlight"
      labelledBy="gallery-title"
      counterTestId="gallery-counter"
      renderTile={(item, index) => <TileContent item={item} index={index} total={GALLERY_ITEMS.length} />}
      hint={
        <>
          <span className="sm:hidden">Swipe to explore. It loops forever.</span>
          <span className="hidden sm:inline">Drag, swipe sideways on a trackpad or use the arrow keys. It loops forever.</span>
        </>
      }
    />
  </section>
);

export default GallerySection;
