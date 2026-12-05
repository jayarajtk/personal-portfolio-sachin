import React from 'react';

/** Shared section heading: eyebrow label, title with a gradient word, optional subtitle. */
const SectionHeader = ({ id, eyebrow, title, highlight, subtitle }) => (
  <div className="reveal mx-auto mb-14 max-w-2xl text-center">
    {eyebrow && <span className="eyebrow mb-5">{eyebrow}</span>}
    <h2 id={id} className="section-title">
      {title && <>{title} </>}
      <span className="text-gradient">{highlight}</span>
    </h2>
    {subtitle && <p className="mt-4 text-lg text-slate-600">{subtitle}</p>}
  </div>
);

export default SectionHeader;
