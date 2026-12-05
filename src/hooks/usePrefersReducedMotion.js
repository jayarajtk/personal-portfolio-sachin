import { useEffect, useState } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

const getMatch = () =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia(QUERY).matches
    : false;

/** True when the visitor has asked the OS to minimise motion; 3D and animation effects switch off. */
const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(getMatch);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    const media = window.matchMedia(QUERY);
    const onChange = () => setReduced(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return reduced;
};

export default usePrefersReducedMotion;
