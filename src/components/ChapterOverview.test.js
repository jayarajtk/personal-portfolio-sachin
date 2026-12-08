import React from 'react';
import ChapterOverview, { CHAPTERS } from './ChapterOverview';
import { BRANCH_COUNT, HERO_HIGHLIGHTS, SKILLS } from '../data/portfolioData';
import { render, act, mockReducedMotion } from '../testUtils';

let sections;

beforeEach(() => {
  // Reduced motion makes the carousel jump straight to its target, so no animation frames are needed.
  mockReducedMotion(true);
  Element.prototype.scrollIntoView = jest.fn();
  sections = Object.fromEntries(
    CHAPTERS.map(({ id }) => {
      const section = document.createElement('section');
      section.id = id;
      document.body.appendChild(section);
      return [id, section];
    })
  );
});

afterEach(() => {
  document.body.innerHTML = '';
});

const scrolledTo = () => Element.prototype.scrollIntoView.mock.instances;
const button = (container, label) => container.querySelector(`button[aria-label="${label}"]`);
const tiles = (container) => container.querySelectorAll('[aria-roledescription="carousel"] article');
const openButton = (container) => [...container.querySelectorAll('button')].find((b) => b.textContent.startsWith('Open '));

test('has a card for every page section, with facts taken from the content', () => {
  const { container, unmount } = render(<ChapterOverview />);
  expect(tiles(container)).toHaveLength(CHAPTERS.length);
  expect(container.textContent).toContain(`${SKILLS.length}professional skills`);
  unmount();
});

test('branch count comes from the shared constant, not a hard-coded number', () => {
  const experience = CHAPTERS.find(({ id }) => id === 'experience');
  expect(experience.headline).toContain(`${BRANCH_COUNT} branches`);
  expect(HERO_HIGHLIGHTS.map(({ title }) => title)).toContain(`${BRANCH_COUNT} Branches`);
});

test('the open button goes to the section of the front card', () => {
  const { container, unmount } = render(<ChapterOverview />);
  act(() => button(container, 'Next chapter').click());
  expect(openButton(container).textContent.trim()).toBe('Open Experience');

  act(() => openButton(container).click());

  expect(scrolledTo()).toEqual([sections.experience]);
  unmount();
});

test('clicking a side card brings it forward; clicking the front card opens it', () => {
  const { container, unmount } = render(<ChapterOverview />);

  act(() => tiles(container)[1].click());
  expect(scrolledTo()).toHaveLength(0);
  expect(openButton(container).textContent.trim()).toBe('Open Experience');

  act(() => tiles(container)[1].click());
  expect(scrolledTo()).toEqual([sections.experience]);
  unmount();
});

test('Enter opens the front card when the carousel has focus', () => {
  const { container, unmount } = render(<ChapterOverview />);
  const stage = container.querySelector('[aria-roledescription="carousel"]');

  act(() => {
    stage.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
  });
  act(() => {
    stage.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  });

  expect(scrolledTo()).toEqual([sections.contact]);
  unmount();
});
