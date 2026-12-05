import { useEffect } from 'react';

/** Adds `is-visible` to every `.reveal` element once it scrolls into view (fade-and-rise entrance). */
const useReveal = () => {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (typeof window.IntersectionObserver !== 'function') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
};

export default useReveal;
