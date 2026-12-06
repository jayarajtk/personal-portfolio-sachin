import { useCallback, useEffect, useRef, useState } from 'react';
import usePrefersReducedMotion from './usePrefersReducedMotion';
import {
  getLayout,
  getTileStyle,
  isSettled,
  projectSnap,
  springStep,
  wrapIndex,
  wrapOffset,
} from '../utils/carouselMath';

const DRAG_THRESHOLD_PX = 6;
const WHEEL_SNAP_DELAY_MS = 140;
const WHEEL_LINE_PX = 16;

/**
 * Drives an endlessly looping 3D carousel.
 *
 * Motion runs in a requestAnimationFrame loop that writes transforms straight to the tile
 * elements (no React re-render per frame) and stops once the spring settles, so an idle
 * gallery costs nothing. React state only changes when the centred tile changes.
 *
 * Input: pointer drag / touch swipe with momentum, horizontal wheel (trackpad swipe or
 * Shift + wheel), arrow keys, and clicking a side tile. Vertical wheel is left to the page
 * so visitors scrolling down are never trapped inside the gallery.
 */
const useInfiniteCarousel = (count) => {
  const reducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const stageRef = useRef(null);
  const tileRefs = useRef([]);
  const motion = useRef({ position: 0, velocity: 0, target: 0 });
  const layout = useRef(getLayout(0));
  const frame = useRef(0);
  const lastTime = useRef(0);
  const activeRef = useRef(0);
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const wheelTimer = useRef(0);

  const render = useCallback(() => {
    const { position } = motion.current;
    tileRefs.current.forEach((tile, index) => {
      if (!tile) return;
      const style = getTileStyle(wrapOffset(index - position, count), layout.current);
      tile.style.transform = style.transform;
      tile.style.opacity = String(style.opacity);
      tile.style.zIndex = String(style.zIndex);
      tile.style.visibility = style.opacity < 0.02 ? 'hidden' : 'visible';
    });

    const centred = wrapIndex(Math.round(position), count);
    if (centred !== activeRef.current) {
      activeRef.current = centred;
      setActiveIndex(centred);
    }
  }, [count]);

  const tick = useCallback(
    (time) => {
      const state = motion.current;
      const dt = (time - lastTime.current) / 1000;
      lastTime.current = time;

      if (!drag.current) {
        const next = springStep(state, state.target, dt);
        state.position = next.position;
        state.velocity = next.velocity;
        if (isSettled(state, state.target)) {
          state.position = state.target;
          state.velocity = 0;
          render();
          frame.current = 0;
          return;
        }
      }

      render();
      frame.current = requestAnimationFrame(tick);
    },
    [render]
  );

  const startLoop = useCallback(() => {
    if (reducedMotion) {
      motion.current.position = motion.current.target;
      motion.current.velocity = 0;
      render();
      return;
    }
    if (frame.current) return;
    lastTime.current = performance.now();
    frame.current = requestAnimationFrame(tick);
  }, [reducedMotion, render, tick]);

  const setTarget = useCallback(
    (target) => {
      motion.current.target = target;
      startLoop();
    },
    [startLoop]
  );

  /** Move by whole tiles; negative goes back. */
  const step = useCallback(
    (delta) => setTarget(Math.round(motion.current.target) + delta),
    [setTarget]
  );

  /** Bring a tile to the centre along the shortest way round the loop. */
  const focusTile = useCallback(
    (index) => {
      const offset = Math.round(wrapOffset(index - motion.current.target, count));
      if (offset !== 0) setTarget(Math.round(motion.current.target) + offset);
    },
    [count, setTarget]
  );

  // Measure the stage, size the tiles and redraw on resize.
  useEffect(() => {
    const measure = () => {
      const stage = stageRef.current;
      if (!stage) return;
      layout.current = getLayout(stage.clientWidth);
      stage.style.setProperty('--tile-w', `${layout.current.tileWidth}px`);
      stage.style.setProperty('--tile-h', `${layout.current.tileHeight}px`);
      render();
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [render]);

  // Horizontal wheel needs a non-passive listener so it can stop the browser's back/forward swipe.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const onWheel = (event) => {
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      if (!horizontal && !event.shiftKey) return;
      event.preventDefault();

      const raw = horizontal ? event.deltaX : event.deltaY;
      const pixels = event.deltaMode === 1 ? raw * WHEEL_LINE_PX : raw;
      setTarget(motion.current.target + pixels / (layout.current.spacing || 1));

      clearTimeout(wheelTimer.current);
      wheelTimer.current = setTimeout(() => setTarget(Math.round(motion.current.target)), WHEEL_SNAP_DELAY_MS);
    };

    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      stage.removeEventListener('wheel', onWheel);
      clearTimeout(wheelTimer.current);
    };
  }, [setTarget]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const onPointerDown = useCallback((event) => {
    if (event.button !== undefined && event.button !== 0) return;
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startPosition: motion.current.position,
      lastX: event.clientX,
      lastTime: performance.now(),
      velocity: 0,
      moved: false,
    };
    suppressClick.current = false;
  }, []);

  const onPointerMove = useCallback(
    (event) => {
      const current = drag.current;
      if (!current || event.pointerId !== current.pointerId) return;

      const dx = event.clientX - current.startX;
      if (!current.moved) {
        if (Math.abs(dx) < DRAG_THRESHOLD_PX) return;
        current.moved = true;
        suppressClick.current = true;
        event.currentTarget.setPointerCapture?.(event.pointerId);
        startLoop();
      }

      const spacing = layout.current.spacing || 1;
      const now = performance.now();
      const elapsed = Math.max(now - current.lastTime, 1) / 1000;
      // Smoothed velocity in tiles per second; dragging left moves forward.
      const instant = -(event.clientX - current.lastX) / spacing / elapsed;
      current.velocity = current.velocity * 0.7 + instant * 0.3;
      current.lastX = event.clientX;
      current.lastTime = now;

      motion.current.position = current.startPosition - dx / spacing;
      motion.current.target = motion.current.position;
      if (reducedMotion) render();
    },
    [reducedMotion, render, startLoop]
  );

  const endDrag = useCallback(
    (event) => {
      const current = drag.current;
      if (!current || event.pointerId !== current.pointerId) return;
      drag.current = null;
      if (!current.moved) return;

      // A pause before letting go cancels the flick.
      const sinceLastMove = performance.now() - current.lastTime;
      const velocity = sinceLastMove > 80 ? 0 : current.velocity;
      motion.current.velocity = velocity;
      setTarget(projectSnap(motion.current.position, velocity));
    },
    [setTarget]
  );

  const onKeyDown = useCallback(
    (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
      }
    },
    [step]
  );

  /**
   * Click handler for a tile; ignored when the click ended a drag. A side tile is brought to
   * the centre; clicking the tile already in the centre calls `onCentredClick` instead.
   */
  const onTileClick = useCallback(
    (index, onCentredClick) => {
      if (suppressClick.current) {
        suppressClick.current = false;
        return;
      }
      if (index === activeRef.current) {
        onCentredClick?.();
        return;
      }
      focusTile(index);
    },
    [focusTile]
  );

  return {
    activeIndex,
    stageRef,
    tileRefs,
    step,
    focusTile,
    onTileClick,
    stageHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onKeyDown,
    },
  };
};

export default useInfiniteCarousel;
