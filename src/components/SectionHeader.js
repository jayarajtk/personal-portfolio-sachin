import React from 'react';

/** Shared section heading: eyebrow label, title with a gradient word, optional subtitle. */
const SectionHeader = ({ id, eyebrow, title, highlight, subtitle }) => (
  <div className="reveal mx-auto mb-10 max-w-2xl md:mb-12 text-center">
    {eyebrow && <span className="eyebrow mb-4">{eyebrow}</span>}
    <h2 id={id} className="section-title">
      {title && <>{title} </>}
      <span className="text-gradient">{highlight}</span>
    </h2>
    {subtitle && <p className="mt-3 text-base text-slate-600 md:text-lg">{subtitle}</p>}
  </div>
);

export default SectionHeader;
