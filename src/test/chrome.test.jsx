import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import TerrainCanvas from '../components/TerrainCanvas';
import Navbar from '../components/Navbar';

describe('Studio Chrome', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.setAttribute('data-theme', 'dark');
  });

  it('renders TerrainCanvas graceful fallback when WebGL is unavailable in jsdom', () => {
    render(
      <ThemeProvider>
        <TerrainCanvas />
      </ThemeProvider>
    );
    expect(screen.getByTestId('terrain-fallback')).toBeInTheDocument();
  });

  it('renders TerrainCanvas fallback when prefers-reduced-motion is enabled', () => {
    const orig = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    render(
      <ThemeProvider>
        <TerrainCanvas />
      </ThemeProvider>
    );
    expect(screen.getByTestId('terrain-fallback')).toBeInTheDocument();
    window.matchMedia = orig;
  });

  it('toggles theme and mobile drawer cleanly in Navbar', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <ThemeProvider>
          <Navbar />
        </ThemeProvider>
      </MemoryRouter>
    );

    const themeBtn = screen.getByRole('button', { name: /switch to light mode/i });
    await user.click(themeBtn);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(screen.getByRole('button', { name: /switch to dark mode/i })).toBeInTheDocument();

    const menuBtn = screen.getByRole('button', { name: /open navigation menu/i });
    await user.click(menuBtn);
    expect(screen.getByRole('dialog', { name: /mobile navigation/i })).toBeInTheDocument();
  });
});
