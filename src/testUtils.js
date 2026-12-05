/* eslint-env jest */
import { createRoot } from 'react-dom/client';
import { act } from 'react';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

/** Renders a React element into a fresh container attached to document.body. */
export const render = (element) => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => root.render(element));
  return {
    container,
    unmount: () => {
      act(() => root.unmount());
      container.remove();
    },
  };
};

/** Stubs window.matchMedia so `prefers-reduced-motion` reports the given value. */
export const mockReducedMotion = (reduced) => {
  window.matchMedia = jest.fn().mockImplementation((query) => ({
    matches: reduced,
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }));
};

export { act };
