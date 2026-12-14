import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import Hero from '../sections/Hero';
import SelectedWork from '../sections/SelectedWork';
import { flagshipProjects } from '../data/projects';

describe('Hero and SelectedWork showcase', () => {
  it('renders hero identity, stats, and resume CTA', () => {
    render(
      <MemoryRouter>
        <ThemeProvider>
          <Hero />
        </ThemeProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/bhagat k s/i);
    expect(screen.getByText('20')).toBeInTheDocument();
    expect(screen.getByText('8.54')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /resume/i })).toHaveAttribute(
      'href',
      '/Bhagat_KS_Resume.pdf'
    );
  });

  it('renders all 7 flagship projects with case study links and artwork', () => {
    render(
      <MemoryRouter>
        <ThemeProvider>
          <SelectedWork />
        </ThemeProvider>
      </MemoryRouter>
    );

    for (const project of flagshipProjects) {
      expect(screen.getByText(project.title)).toBeInTheDocument();
      const escapedTitle = project.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const links = screen.getAllByRole('link', { name: new RegExp(escapedTitle, 'i') });
      expect(links.length).toBeGreaterThanOrEqual(1);
      for (const link of links) {
        expect(link).toHaveAttribute('href', `/work/${project.slug}`);
      }
      expect(screen.getByTestId(`artwork-${project.slug}`)).toBeInTheDocument();
    }
  });
});
