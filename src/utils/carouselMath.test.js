import { getLayout, getTileStyle, isSettled, projectSnap, springStep, wrapIndex, wrapOffset } from './carouselMath';

describe('wrapIndex', () => {
  test.each([
    [0, 0],
    [5, 5],
    [6, 0],
    [-1, 5],
    [-7, 5],
    [13, 1],
  ])('wraps %i into a 6-tile loop as %i', (index, expected) => {
    expect(wrapIndex(index, 6)).toBe(expected);
  });
});

describe('wrapOffset', () => {
  test('takes the shortest way round the loop', () => {
    expect(wrapOffset(1, 6)).toBe(1);
    expect(wrapOffset(5, 6)).toBe(-1); // last tile sits just left of the first
    expect(wrapOffset(-5, 6)).toBe(1);
    expect(wrapOffset(2.5, 6)).toBe(2.5);
    expect(wrapOffset(3.5, 6)).toBe(-2.5);
  });
});

describe('springStep', () => {
  test('settles on the target without overshooting far', () => {
    let state = { position: 0, velocity: 0 };
    let maxPosition = 0;
    for (let frame = 0; frame < 240; frame += 1) {
      state = springStep(state, 1, 1 / 60);
      maxPosition = Math.max(maxPosition, state.position);
    }
    expect(isSettled(state, 1)).toBe(true);
    expect(maxPosition).toBeLessThan(1.05);
  });

  test('caps long frames so a background tab does not jump', () => {
    const fromLongFrame = springStep({ position: 0, velocity: 0 }, 1, 5);
    const fromCappedFrame = springStep({ position: 0, velocity: 0 }, 1, 1 / 30);
    expect(fromLongFrame).toEqual(fromCappedFrame);
  });
});

describe('projectSnap', () => {
  test('snaps a slow release to the nearest tile', () => {
    expect(projectSnap(2.3, 0)).toBe(2);
    expect(projectSnap(2.6, 0)).toBe(3);
  });

  test('carries a flick forward, but never more than 3 tiles', () => {
    expect(projectSnap(0, 8)).toBe(2);
    expect(projectSnap(0, 200)).toBe(3);
    expect(projectSnap(0, -200)).toBe(-3);
  });
});

describe('getLayout', () => {
  test('phones get one large tile with neighbours peeking', () => {
    const layout = getLayout(375);
    expect(layout.compact).toBe(true);
    expect(layout.tileWidth).toBeCloseTo(270);
    expect(layout.spacing).toBeLessThan(layout.tileWidth);
  });

  test('desktop tiles are capped in size', () => {
    const layout = getLayout(1280);
    expect(layout.compact).toBe(false);
    expect(layout.tileWidth).toBe(360);
  });
});

describe('getTileStyle', () => {
  const layout = getLayout(1280);

  test('the centre tile is flat, full size and on top', () => {
    const style = getTileStyle(0, layout);
    expect(style.opacity).toBe(1);
    expect(style.zIndex).toBe(100);
    expect(style.transform).toContain('rotateY(0.00deg)');
    expect(style.transform).toContain('scale(1.000)');
  });

  test('side tiles turn toward the centre and sit further back', () => {
    const right = getTileStyle(1, layout);
    const left = getTileStyle(-1, layout);
    expect(right.transform).toContain('rotateY(-32.00deg)');
    expect(left.transform).toContain('rotateY(32.00deg)');
    expect(right.zIndex).toBeLessThan(100);
  });

  test('tiles are invisible by the time they wrap to the other side', () => {
    expect(getTileStyle(3, layout).opacity).toBe(0);
    expect(getTileStyle(-3, layout).opacity).toBe(0);
  });
});
