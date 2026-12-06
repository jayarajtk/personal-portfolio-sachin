import React from 'react';
import GallerySection from './GallerySection';
import { GALLERY_ITEMS } from '../data/portfolioData';
import { render, act, mockReducedMotion } from '../testUtils';

const total = String(GALLERY_ITEMS.length).padStart(2, '0');

beforeEach(() => {
  // Reduced motion makes the carousel jump straight to its target, so no animation frames are needed.
  mockReducedMotion(true);
});

afterEach(() => {
  document.body.innerHTML = '';
});

const counter = (container) => container.querySelector('[data-testid="gallery-counter"]').textContent;
const button = (container, label) => container.querySelector(`button[aria-label="${label}"]`);
const stage = (container) => container.querySelector('[aria-roledescription="carousel"]');

test('next and previous loop around the ends', () => {
  const { container, unmount } = render(<GallerySection />);
  expect(counter(container)).toBe(`01 / ${total}`);

  act(() => button(container, 'Previous highlight').click());
  expect(counter(container)).toBe(`${total} / ${total}`);

  act(() => button(container, 'Next highlight').click());
  act(() => button(container, 'Next highlight').click());
  expect(counter(container)).toBe(`02 / ${total}`);
  unmount();
});

test('dots jump straight to a highlight', () => {
  const { container, unmount } = render(<GallerySection />);
  const last = GALLERY_ITEMS[GALLERY_ITEMS.length - 1];

  act(() => button(container, `Show ${last.title}`).click());

  expect(counter(container)).toBe(`${total} / ${total}`);
  expect(container.querySelector('[aria-live="polite"]').textContent).toContain(last.title);
  unmount();
});

test('arrow keys move the gallery when it has focus', () => {
  const { container, unmount } = render(<GallerySection />);

  act(() => {
    stage(container).dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
  });
  expect(counter(container)).toBe(`02 / ${total}`);

  act(() => {
    stage(container).dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
  });
  expect(counter(container)).toBe(`01 / ${total}`);
  unmount();
});

const setupDrag = (container) => {
  const el = stage(container);
  // jsdom has no layout, so give the stage a desktop width (tile spacing 345.6px).
  Object.defineProperty(el, 'clientWidth', { value: 1280, configurable: true });
  act(() => window.dispatchEvent(new Event('resize')));

  const now = jest.spyOn(performance, 'now');
  return (type, clientX, time) =>
    act(() => {
      now.mockReturnValue(time);
      const event = new MouseEvent(type, { bubbles: true, clientX, button: 0 });
      Object.defineProperty(event, 'pointerId', { value: 1 });
      el.dispatchEvent(event);
    });
};

afterEach(() => jest.restoreAllMocks());

test('a slow drag of one tile width moves to the next highlight', () => {
  const { container, unmount } = render(<GallerySection />);
  const pointer = setupDrag(container);

  pointer('pointerdown', 800, 0);
  pointer('pointermove', 600, 200);
  pointer('pointermove', 455, 400);
  pointer('pointerup', 455, 900); // paused before letting go: no momentum

  expect(counter(container)).toBe(`02 / ${total}`);
  unmount();
});

test('a quick flick carries on past the next tile', () => {
  const { container, unmount } = render(<GallerySection />);
  const pointer = setupDrag(container);

  pointer('pointerdown', 800, 0);
  pointer('pointermove', 700, 16);
  pointer('pointermove', 455, 32);
  pointer('pointerup', 455, 40);

  const position = Number(counter(container).slice(0, 2));
  expect(position).toBeGreaterThan(2);
  unmount();
});
