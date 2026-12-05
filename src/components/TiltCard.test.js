import React from 'react';
import TiltCard from './TiltCard';
import { render, act, mockReducedMotion } from '../testUtils';

const RECT = { left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100, x: 0, y: 0 };

beforeEach(() => {
  window.requestAnimationFrame = (cb) => {
    cb();
    return 1;
  };
  window.cancelAnimationFrame = jest.fn();
});

const renderCard = () => {
  const view = render(<TiltCard data-testid="card">content</TiltCard>);
  const card = view.container.querySelector('[data-testid="card"]');
  card.getBoundingClientRect = () => RECT;
  return { ...view, card };
};

const movePointer = (card, clientX, clientY) =>
  act(() => {
    card.dispatchEvent(new MouseEvent('pointermove', { bubbles: true, clientX, clientY }));
  });

test('tilts toward the pointer and resets when it leaves', () => {
  mockReducedMotion(false);
  const { card, unmount } = renderCard();

  movePointer(card, 200, 0); // top-right corner

  expect(card.style.getPropertyValue('--ry')).toBe('8.00deg');
  expect(card.style.getPropertyValue('--rx')).toBe('8.00deg');
  expect(card.classList.contains('is-tilting')).toBe(true);

  act(() => {
    card.dispatchEvent(new MouseEvent('pointerout', { bubbles: true, relatedTarget: document.body }));
  });

  expect(card.style.getPropertyValue('--ry')).toBe('0deg');
  expect(card.classList.contains('is-tilting')).toBe(false);
  unmount();
});

test('does not tilt when the visitor prefers reduced motion', () => {
  mockReducedMotion(true);
  const { card, unmount } = renderCard();

  movePointer(card, 200, 0);

  expect(card.style.getPropertyValue('--ry')).toBe('');
  expect(card.classList.contains('is-tilting')).toBe(false);
  unmount();
});
