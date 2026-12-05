import React from 'react';

/** Fixed, decorative gradient blobs and grid behind every section; the glass surfaces blur these. */
const AuroraBackground = () => (
  <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-indigo-50/60 to-slate-50" />
    <div className="aurora-blob -left-32 -top-24 h-[34rem] w-[34rem] bg-primary-300" />
    <div className="aurora-blob right-[-10rem] top-[18%] h-[30rem] w-[30rem] bg-violet-300" style={{ animationDelay: '-6s' }} />
    <div className="aurora-blob bottom-[-12rem] left-[20%] h-[32rem] w-[32rem] bg-cyan-200" style={{ animationDelay: '-12s' }} />
    <div className="bg-grid absolute inset-0" />
  </div>
);

export default AuroraBackground;
