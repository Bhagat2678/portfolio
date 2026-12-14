import { describe, it, expect } from 'vitest';
import {
  flagshipProjects,
  archiveProjects,
  ARCHIVE_CATEGORIES,
  getProjectBySlug,
  getNextProject,
} from '../data/projects';
import { personalInfo, socialLinks, capabilityDomains } from '../data/profile';
import {
  publications,
  experienceItems,
  educationItem,
  certifications,
  workshops,
} from '../data/credentials';

describe('portfolio data invariants', () => {
  const allProjects = [...flagshipProjects, ...archiveProjects];

  it('contains exactly 7 flagship and 9 archive projects (16 total)', () => {
    expect(flagshipProjects).toHaveLength(7);
    expect(archiveProjects).toHaveLength(9);
    expect(allProjects).toHaveLength(16);
  });

  it('excludes removed repositories completely', () => {
    const serialized = JSON.stringify(allProjects).toLowerCase();
    expect(serialized).not.toContain('quadrant');
    expect(serialized).not.toContain('modelswap');
    expect(serialized).not.toContain('bharat lens');
    expect(serialized).not.toContain('akshayanagara');
    expect(serialized).not.toContain('medballast');
    expect(serialized).not.toContain('sky cabin');
  });

  it('has unique slugs and zero placeholder # URLs', () => {
    const slugs = allProjects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(allProjects.length);
    for (const p of allProjects) {
      expect(p.githubUrl).not.toBe('#');
      expect(p.liveUrl).not.toBe('#');
    }
  });

  it('enforces null githubUrl for private repos and valid https URL for public repos', () => {
    for (const p of allProjects) {
      if (p.visibility === 'private') {
        expect(p.githubUrl).toBeNull();
      } else {
        expect(p.githubUrl).toMatch(/^https:\/\/github\.com\/[^/]+\/[^/]+$/);
      }
    }
  });

  it('provides full case-study fields for every flagship project', () => {
    for (const p of flagshipProjects) {
      expect(p.index).toMatch(/^0[1-7]$/);
      expect(p.challenge.length).toBeGreaterThan(30);
      expect(p.architecture.length).toBeGreaterThan(30);
      expect(p.highlights.length).toBeGreaterThanOrEqual(3);
      expect(p.stack.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('maps every archive project to a supported filter category', () => {
    const valid = new Set(ARCHIVE_CATEGORIES.filter((c) => c !== 'All'));
    for (const p of archiveProjects) {
      expect(valid.has(p.category)).toBe(true);
    }
  });

  it('resolves getProjectBySlug and wraps getNextProject cleanly', () => {
    expect(getProjectBySlug('armadrillo')?.title).toContain('ARMADRILLO');
    expect(getProjectBySlug('non-existent')).toBeNull();
    expect(getNextProject('zero-dep-markdown')?.slug).toBe('armadrillo');
    expect(getNextProject('armadrillo')?.slug).toBe('ai-budget-benchmark');
  });

  it('includes complete profile, social links, and credentials without resume or Semantic Scholar links', () => {
    expect(personalInfo.resumeUrl).toBeUndefined();
    expect(socialLinks.map((s) => s.name)).toEqual(['GitHub', 'LinkedIn']);
    expect(JSON.stringify({ personalInfo, socialLinks, publications, allProjects }).toLowerCase()).not.toContain(
      'semanticscholar'
    );
    expect(capabilityDomains).toHaveLength(4);
    expect(publications).toHaveLength(2);
    expect(experienceItems.length).toBeGreaterThanOrEqual(1);
    expect(educationItem.cgpa).toBe('8.7 / 10');
    expect(certifications).toHaveLength(4);
    expect(certifications.some((c) => c.name === 'Java Foundations' && c.issuer === 'Infosys Springboard')).toBe(true);
    expect(certifications.some((c) => /cyber security/i.test(c.name))).toBe(false);
    expect(workshops).toHaveLength(2);
  });
});
