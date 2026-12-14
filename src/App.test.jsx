import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import App from './App';
import { afterEach, expect, test, vi } from 'vitest';

afterEach(() => {
  cleanup();
});

test('renders App component', async () => {
  render(<App />);
  const headerElement = screen.getByText(/Render Flow/i);
  expect(headerElement).toBeTruthy();
  await screen.findByRole('tablist', { name: /input mode selector/i }, { timeout: 8000 });
}, 15000);

test('tapping a feature card switches mode and scrolls to input', async () => {
  const scrollIntoViewMock = vi.fn();
  window.HTMLElement.prototype.scrollIntoView = scrollIntoViewMock;

  render(<App />);

  // Wait for lazy converter to load
  await screen.findByRole('tablist', { name: /input mode selector/i }, { timeout: 8000 });

  const latexButtons = screen.getAllByRole('button', { name: /Typeset LaTeX for LaTeX to Image/i });
  fireEvent.click(latexButtons[0]);

  await waitFor(() => {
    expect(document.title).toBe('LaTeX to PNG Converter');
  });
  await screen.findByLabelText('Input LaTeX', {}, { timeout: 8000 });
  expect(scrollIntoViewMock).toHaveBeenCalled();
}, 15000);

test('renders FeatureShowcase directly below main input area and above FeatureCards', async () => {
  const { container } = render(<App />);
  await screen.findByRole('tablist', { name: /input mode selector/i }, { timeout: 8000 });

  const main = container.querySelector('main');
  const sections = Array.from(main.children);
  expect(sections).toHaveLength(3);
  expect(sections[0].tagName).toBe('SECTION');
  expect(sections[1].getAttribute('aria-label')).toBe('Feature Showcase');
  expect(sections[2].getAttribute('aria-label')).toBe('Features and Conversion Tools');
}, 15000);
