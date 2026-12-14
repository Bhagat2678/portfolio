import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppShell } from '../App';

describe('Application routing', () => {
  it('renders HomePage on /', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppShell />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { level: 1, name: /bhagat k s/i })).toBeInTheDocument();
    expect(screen.getByText(/flagship case studies/i)).toBeInTheDocument();
  });

  it('renders a public flagship case study with GitHub link and next project wrap', async () => {
    render(
      <MemoryRouter initialEntries={['/work/zero-dep-markdown']}>
        <AppShell />
      </MemoryRouter>
    );
    expect(
      await screen.findByRole('heading', { level: 1, name: /zero-dep markdown visualizer/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view repository/i })).toHaveAttribute(
      'href',
      'https://github.com/Achyut-MS/soul-less-sages'
    );
    expect(screen.getByRole('link', { name: /armadrillo/i })).toHaveAttribute(
      'href',
      '/work/armadrillo'
    );
  });

  it('renders a private flagship case study with Private Repository badge and no GitHub link', async () => {
    render(
      <MemoryRouter initialEntries={['/work/ai-budget-benchmark']}>
        <AppShell />
      </MemoryRouter>
    );
    expect(
      await screen.findByRole('heading', { level: 1, name: /ai budget benchmark/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/private repository/i)).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /view repository/i })).not.toBeInTheDocument();
  });

  it('renders NotFoundPage for unknown /work/:slug paths', async () => {
    render(
      <MemoryRouter initialEntries={['/work/does-not-exist']}>
        <AppShell />
      </MemoryRouter>
    );
    expect(await screen.findByRole('heading', { name: /page not found/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /return home/i })).toHaveAttribute('href', '/');
  });

  it('handles malformed hash fragments without throwing DOMException', () => {
    render(
      <MemoryRouter initialEntries={['/#123-invalid-selector']}>
        <AppShell />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { level: 1, name: /bhagat k s/i })).toBeInTheDocument();
  });
});
