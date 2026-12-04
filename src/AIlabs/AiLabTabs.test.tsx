// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import AiLabPage from './AiLabPage';

function ChangeHash() {
  const navigate = useNavigate();
  return <button onClick={() => navigate('/ai-lab#skills')}>Open skills link</button>;
}

afterEach(cleanup);

describe('AI Lab tabs', () => {
  it('shows the skills tab when navigation changes the hash on the same page', () => {
    render(<MemoryRouter initialEntries={['/ai-lab#experiments']}><ChangeHash /><AiLabPage /></MemoryRouter>);
    expect(screen.getByRole('tab', { name: 'Experiments & projects' }).getAttribute('aria-selected')).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: 'Open skills link' }));
    expect(screen.getByRole('tab', { name: 'AI skills & agents' }).getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('link', { name: 'Explore the Design Brief Builder' }).getAttribute('href')).toBe('/ai-lab/design-brief-builder');
    expect(screen.getByText('Browse by type').parentElement?.className).toBe('hidden');
  });
  it('retains the existing experiments when switching tabs', () => {
    render(<MemoryRouter initialEntries={['/ai-lab#skills']}><AiLabPage /></MemoryRouter>);
    fireEvent.click(screen.getByRole('tab', { name: 'Experiments & projects' }));
    expect(document.body.textContent).toContain('Designing an End-to-End Product Prototype with AI');
    expect(screen.getByText('Design Workflow Automation')).toBeTruthy();
  });
});
