import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProjectArchive from '../sections/ProjectArchive';
import ResearchExperience from '../sections/ResearchExperience';
import AboutCapabilities from '../sections/AboutCapabilities';

describe('ProjectArchive, AboutCapabilities, and ResearchExperience', () => {
  it('filters archive projects by category and expands public vs private details safely', async () => {
    const user = userEvent.setup();
    render(<ProjectArchive />);

    expect(screen.getByText('MediKiosk+ (SIEG-VI)')).toBeInTheDocument();
    expect(screen.getByText('Underleaf')).toBeInTheDocument();
    expect(screen.queryByText(/quadrant/i)).not.toBeInTheDocument();

    const filterGroup = screen.getByRole('group', { name: /filter archive by category/i });
    await user.click(within(filterGroup).getByRole('button', { name: /systems & graphics/i }));
    expect(screen.getByText('Underleaf')).toBeInTheDocument();
    expect(screen.getByText('Sky Cabin 3D')).toBeInTheDocument();
    expect(screen.queryByText('Zenvest — Personal Finance Manager')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /underleaf/i }));
    expect(screen.getByText(/local-first markdown project workspace/i)).toBeInTheDocument();
    expect(screen.getByText(/private repository/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /akshayanagara lake f1 simulator/i }));
    const ghLink = screen.getByRole('link', { name: /view on github/i });
    expect(ghLink).toHaveAttribute('href', 'https://github.com/Akshayweeby/FCG_mini');
  });

  it('renders both research publications, Maker Space DSATM experience, and capabilities', () => {
    render(
      <>
        <AboutCapabilities />
        <ResearchExperience />
      </>
    );

    expect(screen.getByText(/ai, ml & computer vision/i)).toBeInTheDocument();
    expect(screen.getByText(/real-time maternal and fetal monitoring/i)).toBeInTheDocument();
    expect(screen.getByText(/a study on indian toll management/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /event coordinator & creative designer/i })).toBeInTheDocument();
    expect(screen.getAllByText(/8\.54 \/ 10/i).length).toBeGreaterThanOrEqual(1);
  });
});
