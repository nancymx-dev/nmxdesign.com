// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import CaseStudies from './CaseStudies';

const mediaQuery = (matches: boolean) => ({
  matches,
  media: '(prefers-reduced-motion: reduce)',
  onchange: null,
  addListener: vi.fn(),
  removeListener: vi.fn(),
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  dispatchEvent: vi.fn(),
});

beforeEach(() => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => mediaQuery(false)),
  );
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('case study video previews', () => {
  it('keeps all four project links and lets visitors pause and resume the videos', () => {
    const { container } = render(
      <MemoryRouter>
        <CaseStudies />
      </MemoryRouter>,
    );
    expect(container.querySelectorAll('.case-journal-card')).toHaveLength(4);
    expect(container.querySelectorAll('video')).toHaveLength(3);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(3);
    fireEvent.click(screen.getByRole('button', { name: 'Pause videos' }));
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalledTimes(3);
    fireEvent.click(screen.getByRole('button', { name: 'Play videos' }));
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(6);
  });

  it('pauses previews when reduced motion is requested', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => mediaQuery(true)),
    );
    render(
      <MemoryRouter>
        <CaseStudies />
      </MemoryRouter>,
    );
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalledTimes(3);
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Play videos' })).toBeTruthy();
  });
});
