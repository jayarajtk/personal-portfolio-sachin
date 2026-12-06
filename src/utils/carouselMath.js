// Pure helpers for the infinite 3D gallery. Positions are measured in tiles: position 2.5 means
// halfway between tile 2 and tile 3. Kept free of DOM access so they can be unit tested.

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/** Index in [0, length) for any integer, including negatives. */
export const wrapIndex = (index, length) => ((index % length) + length) % length;

/** Shortest signed distance on a loop of `length` tiles, in [-length/2, length/2). */
export const wrapOffset = (rawOffset, length) =>
  ((((rawOffset + length / 2) % length) + length) % length) - length / 2;

/**
 * One frame of a damped spring pulling `position` toward `target`.
 * Frame-rate independent; dt is capped so a background tab does not make it jump.
 */
export const springStep = (state, target, dtSeconds, { stiffness = 140, damping = 24 } = {}) => {
  const dt = Math.min(dtSeconds, 1 / 30);
  const acceleration = stiffness * (target - state.position) - damping * state.velocity;
  const velocity = state.velocity + acceleration * dt;
  return { position: state.position + velocity * dt, velocity };
};

export const isSettled = (state, target) =>
  Math.abs(target - state.position) < 0.0005 && Math.abs(state.velocity) < 0.005;

/** Where a flick lands: current position plus momentum, snapped to a whole tile (at most 3 tiles away). */
export const projectSnap = (position, velocity, { momentum = 0.22, maxTiles = 3 } = {}) => {
  const projected = clamp(velocity * momentum, -maxTiles, maxTiles);
  return Math.round(position + projected);
};

/** Tile size and spacing for a stage of the given width; phones get one large tile with neighbours peeking. */
export const getLayout = (stageWidth) => {
  const compact = stageWidth < 640;
  const tileWidth = compact ? Math.min(stageWidth * 0.72, 340) : clamp(stageWidth * 0.3, 280, 360);
  return {
    compact,
    tileWidth,
    tileHeight: tileWidth * (compact ? 1.3 : 1.28),
    spacing: compact ? tileWidth * 0.78 : Math.min(stageWidth * 0.27, 380),
    depth: compact ? 150 : 220,
  };
};

/** 3D transform, opacity and stacking for a tile `offset` tiles away from the centre. */
export const getTileStyle = (offset, layout) => {
  const distance = Math.abs(offset);
  const rotateY = clamp(-offset * 32, -60, 60);
  const scale = Math.max(0.72, 1 - distance * 0.1);
  // Fully opaque near the centre, fading out before a tile wraps to the other side.
  const opacity = clamp(1 - Math.max(0, distance - 0.6) * 0.5, 0, 1);
  return {
    transform: `translate3d(${(offset * layout.spacing).toFixed(2)}px, 0, ${(-distance * layout.depth).toFixed(2)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
    opacity,
    zIndex: Math.round(100 - distance * 10),
  };
};
