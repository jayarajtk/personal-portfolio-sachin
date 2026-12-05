import React from 'react';
import Navigation, { NAV_ITEMS } from './Navigation';
import { render, act, mockReducedMotion } from '../testUtils';

let observerCallback;

beforeEach(() => {
  mockReducedMotion(false);
  window.IntersectionObserver = jest.fn((callback) => {
    observerCallback = callback;
    return { observe: jest.fn(), disconnect: jest.fn(), unobserve: jest.fn() };
  });
  Element.prototype.scrollIntoView = jest.fn();

  NAV_ITEMS.forEach(({ id }) => {
    const section = document.createElement('section');
    section.id = id;
    document.body.appendChild(section);
  });
});

afterEach(() => {
  document.body.innerHTML = '';
});

const dockButton = (container, label) =>
  container.querySelector(`nav[aria-label="Sections"] button[aria-label="${label}"]`);

test('shows a dock button for every section', () => {
  const { container, unmount } = render(<Navigation />);
  NAV_ITEMS.forEach(({ label }) => {
    expect(dockButton(container, label)).not.toBeNull();
  });
  unmount();
});

test('scrolls to the section when its nav item is clicked', () => {
  const { container, unmount } = render(<Navigation />);
  const skills = document.getElementById('skills');

  act(() => dockButton(container, 'Skills').click());

  expect(skills.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
  expect(Element.prototype.scrollIntoView.mock.instances[0]).toBe(skills);
  unmount();
});

test('marks the section in view as current', () => {
  const { container, unmount } = render(<Navigation />);
  expect(dockButton(container, 'Home').getAttribute('aria-current')).toBe('true');

  act(() =>
    observerCallback([{ isIntersecting: true, target: document.getElementById('experience') }])
  );

  expect(dockButton(container, 'Experience').getAttribute('aria-current')).toBe('true');
  expect(dockButton(container, 'Home').getAttribute('aria-current')).toBeNull();
  unmount();
});
