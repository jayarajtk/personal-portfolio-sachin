import { useCallback, useRef } from 'react';
import usePrefersReducedMotion from './usePrefersReducedMotion';

/**
 * Pointer-driven 3D tilt. Writes CSS variables (--rx, --ry, --gx, --gy) on the element
 * instead of React state so moving the mouse does not re-render the component.
 * Pair the element with the `.tilt` class (and optionally a `.tilt-glare` child).
 */
const useTilt = ({ max = 10 } = {}) => {
  const ref = useRef(null);
  const frame = useRef(0);
  const reducedMotion = usePrefersReducedMotion();

  const onPointerMove = useCallback(
    (event) => {
      const el = ref.current;
      if (!el || reducedMotion || event.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;

      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        el.classList.add('is-tilting');
        el.style.setProperty('--ry', `${((px - 0.5) * 2 * max).toFixed(2)}deg`);
        el.style.setProperty('--rx', `${((0.5 - py) * 2 * max).toFixed(2)}deg`);
        el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      });
    },
    [max, reducedMotion]
  );

  const onPointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.classList.remove('is-tilting');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  }, []);

  return { ref, onPointerMove, onPointerLeave };
};

export default useTilt;
