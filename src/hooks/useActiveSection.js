import { useEffect, useState } from 'react';

/**
 * Scroll-spy: returns the id of the section currently crossing the middle band of the viewport.
 * Used by the navigation to highlight where the visitor is.
 */
const useActiveSection = (sectionIds) => {
  const [activeId, setActiveId] = useState(sectionIds[0]);
  const idsKey = sectionIds.join('|');

  useEffect(() => {
    if (typeof window.IntersectionObserver !== 'function') return undefined;
    const ids = idsKey.split('|');
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [idsKey]);

  return activeId;
};

export default useActiveSection;
