# Portfolio Website Major Rework — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `Bhagat2678/portfolio` into a Bold Creative Studio / Interactive Showcase featuring Dual Dark ("Obsidian Studio") and Light ("Editorial Paper") themes, a bespoke Three.js GLSL centerpiece, 7 flagship case studies (`/work/:slug`), a 13-project filterable archive (20 deduplicated projects total, `Quadrants` excluded), updated research/experience/credentials, and preserved EmailJS + PDF resume functionality.

**Architecture:** React 19 + Vite 7 SPA styled with Tailwind CSS v4 and custom CSS theme tokens (`data-theme="dark" | "light"`). Motion is unified on GSAP (ScrollTrigger) + Lenis smooth scrolling, paired with a standalone Three.js GLSL `TerrainCanvas` component. Pure data modules (`src/data/`) are decoupled from presentation sections (`src/sections/`) and routed pages (`src/pages/` via `react-router-dom`), with static SPA routing fallbacks (`vercel.json` + `public/404.html`).

**Tech Stack:** React 19, Vite 7, Tailwind CSS v4 (`@tailwindcss/vite`), React Router v7, GSAP 3, Lenis, Three.js, EmailJS, Lucide React, React Icons, Vitest + React Testing Library + jsdom.

**Spec:** `docs/superpowers/specs/2026-12-14-portfolio-rework-design.md`

## Global Constraints

- Exact project inventory: **7 Flagship Projects** (`armadrillo`, `ai-budget-benchmark`, `coffee-bean-tray-report`, `bedrock`, `evidence-chain`, `agentcraft`, `zero-dep-markdown`) + **13 Archive Projects** = **20 total**.
- `Quadrants` (`ML Model Swap`) MUST NOT appear anywhere in data, UI, or tests.
- Private repositories MUST display high-level summaries and a `"Private"` / `"Private Repository"` badge with `githubUrl: null` (zero broken links, zero `#` placeholder URLs, zero secrets).
- Dual themes MUST be supported: Dark ("Obsidian Studio": `#09090B`, `#111114`, `#F4F1EA`, `#FF4D2E`) and Light ("Editorial Paper": `#F5F2EB`, `#FFFFFF`, `#111114`, `#E63E1F`), persisted in `localStorage` with an early pre-paint `<script>` in `index.html`.
- Native system cursor MUST remain visible (`cursor: none` is prohibited); no 2.5s blocking preloader.
- Redundant packages (`animejs`, `framer-motion`, `@gsap/react`, `@react-three/fiber`, `@react-three/drei`) MUST be removed from `package.json`.
- Resume PDF stays at `/Bhagat_KS_Resume.pdf`; EmailJS contact form stays wired to `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`.

## Review Focus

- WebGL context creation failure or `prefers-reduced-motion: reduce` -> `TerrainCanvas` catches errors and renders the styled CSS architectural fallback grid without crashing the Hero (pinned in Task 4).
- Corrupted `localStorage` value (e.g., `'sepia'`) or inaccessible `localStorage` -> `ThemeContext` safely defaults to `'dark'` without throwing (pinned in Task 3).
- Missing `VITE_EMAILJS_*` environment variables -> `Contact` detects missing config before calling `emailjs.sendForm` and renders a clear fallback with a direct `mailto:bhagatks2678@gmail.com` link (pinned in Task 7).
- Private repositories in Archive rows and `/work/ai-budget-benchmark` -> render a non-link `"Private"` / `"Private Repository"` badge and never emit `href="#"` or a GitHub anchor (pinned in Tasks 2, 6, 8).
- Unknown `/work/:slug` URLs -> render `NotFoundPage` with a working return link to `/`, and `public/404.html` + `index.html` restore script preserve SPA paths on static hosts (pinned in Task 8).

---

## File Map

| File | Responsibility |
| :--- | :--- |
| `package.json`, `vite.config.js`, `eslint.config.js` | Dependencies, Tailwind v4 plugin, Vitest (`jsdom`) config, lint rules |
| `index.html`, `vercel.json`, `public/404.html` | Google Fonts (`Syne`, `Plus Jakarta Sans`, `JetBrains Mono`), pre-paint theme script, SPA redirect fallback |
| `src/styles/tokens.css`, `src/styles/index.css` | Dark/Light CSS variables, Tailwind v4 import, grain texture, base typography & focus outlines |
| `src/data/profile.js` | Personal metadata, social links (GitHub, LinkedIn, Semantic Scholar), bio, stats, 4-domain capability matrix |
| `src/data/projects.js` | `flagshipProjects` (7), `archiveProjects` (13), `ARCHIVE_CATEGORIES`, `getProjectBySlug`, `getNextProject` |
| `src/data/credentials.js` | Experience (Maker Space DSATM), Education (DSATM), Publications (IEEE CSITSS 2025, AIJFR 2025), Certifications & Workshops |
| `src/context/ThemeContext.jsx` | Theme state, `toggleTheme`, safe `localStorage` sync, `data-theme` attribute |
| `src/components/TerrainCanvas.jsx` | Standalone Three.js custom GLSL wireframe+particle terrain adapting to theme, pointer, and scroll with fallback |
| `src/components/Navbar.jsx` | Floating studio header, scroll hairline, theme toggle, Resume CTA, mobile drawer |
| `src/components/MagneticCursorBadge.jsx` | Desktop-only contextual hover pill (`VIEW CASE ↗`) over flagship cards |
| `src/components/ProjectArtwork.jsx` | 7 theme-aware bespoke technical/editorial SVG compositions keyed by project `slug` |
| `src/components/ScrollManager.jsx` | Lenis + GSAP ScrollTrigger sync and route/hash scroll restoration |
| `src/sections/Hero.jsx` | Full-viewport kinetic hero over `TerrainCanvas`, marquee, CTAs, proof bar |
| `src/sections/SelectedWork.jsx` | Asymmetric showcase of the 7 flagship projects linking to `/work/:slug` |
| `src/sections/ProjectArchive.jsx` | Category-filtered expandable archive of the 13 archive projects |
| `src/sections/AboutCapabilities.jsx` | Editorial bio + 4-domain capabilities matrix |
| `src/sections/ResearchExperience.jsx` | Published papers, Maker Space DSATM experience, education, certifications & workshops |
| `src/sections/Contact.jsx` | Editorial contact header, copy-email button, social links, EmailJS form with config guard |
| `src/sections/Footer.jsx` | Studio footer with back-to-top anchor and copyright |
| `src/pages/HomePage.jsx` | Composes all 6 home sections |
| `src/pages/CaseStudyPage.jsx` | Editorial case study at `/work/:slug` with Next Project loop |
| `src/pages/NotFoundPage.jsx` | Clean 404 route with return-home CTA |
| `src/App.jsx`, `src/main.jsx` | `BrowserRouter`, `ThemeProvider`, `ScrollManager`, `Navbar`, routes, `Footer` |

---

### Task 1: Dependencies, Tailwind v4, Vitest Setup, Static SPA Config & Legacy Cleanup

**Files:**
- Modify: `package.json`
- Modify: `vite.config.js`
- Modify: `index.html`
- Create: `vercel.json`
- Create: `public/404.html`
- Create: `src/test/setup.js`
- Create: `src/test/smoke.test.js`
- Delete: `src/components/Preloader.jsx`, `src/components/CustomCursor.jsx`, `src/components/Scene.jsx`, `src/hooks/useAnimeOnScroll.js`, `src/data/portfolio.js`, `src/index.css`, `src/sections/About.jsx`, `src/sections/Skills.jsx`, `src/sections/Projects.jsx`, `src/sections/Experience.jsx`, `src/assets/project1.png`, `src/assets/project2.png`, `src/assets/project3.png`, `src/assets/project4.png`

**Interfaces:**
- Produces: `npm test` (Vitest runner), `npm run build` (Vite + Tailwind v4), `window.__THEME_INIT__` pre-paint `<html data-theme>` setup, SPA static fallback.

- [ ] **Step 1: Update `package.json` dependencies and scripts**

Update `package.json` to remove `animejs`, `framer-motion`, `@gsap/react`, `@react-three/fiber`, `@react-three/drei`, add `react-router-dom`, `lucide-react`, `tailwindcss`, `@tailwindcss/vite`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`, and add `"test": "vitest run"` script.

```json
{
  "name": "portfolio",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview",
    "test": "vitest run"
  },
  "dependencies": {
    "@emailjs/browser": "^4.4.1",
    "gsap": "^3.14.2",
    "lenis": "^1.3.17",
    "lucide-react": "^0.511.0",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "react-icons": "^5.5.0",
    "react-router-dom": "^7.6.0",
    "three": "^0.183.1"
  },
  "devDependencies": {
    "@eslint/js": "^9.39.1",
    "@tailwindcss/vite": "^4.1.11",
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.3.0",
    "@testing-library/user-event": "^14.6.1",
    "@types/react": "^19.2.7",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^5.1.1",
    "eslint": "^9.39.1",
    "eslint-plugin-react-hooks": "^7.0.1",
    "eslint-plugin-react-refresh": "^0.4.24",
    "globals": "^16.5.0",
    "jsdom": "^26.1.0",
    "tailwindcss": "^4.1.11",
    "vite": "^7.3.1",
    "vitest": "^3.2.4"
  }
}
```

- [ ] **Step 2: Install updated dependencies**

Run inside `GitHub\portfolio`: `npm install`
Expected: exits 0, `node_modules` updated cleanly with no removed packages left behind.

- [ ] **Step 3: Configure `vite.config.js` with Tailwind v4 and Vitest**

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    css: false,
  },
});
```

- [ ] **Step 4: Create `src/test/setup.js` and `src/test/smoke.test.js`**

`src/test/setup.js`:
```javascript
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

afterEach(() => {
  cleanup();
});

if (!window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

if (!window.IntersectionObserver) {
  window.IntersectionObserver = class IntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

if (!window.ResizeObserver) {
  window.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}
```

`src/test/smoke.test.js`:
```javascript
import { describe, it, expect } from 'vitest';

describe('test harness', () => {
  it('runs in jsdom environment', () => {
    expect(typeof document).toBe('object');
  });
});
```

- [ ] **Step 5: Update `index.html`, create `vercel.json` and `public/404.html`**

`index.html`:
```html
<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Bhagat K S — AI/ML, Computer Vision, Systems & Full-Stack Engineer. Interactive portfolio, case studies, and published research." />
  <meta property="og:title" content="Bhagat K S — Creative Systems & AI Engineer" />
  <meta property="og:description" content="Selected work across robotics, edge AI, computer vision, C23 systems, and full-stack engineering." />
  <meta property="og:type" content="website" />
  <meta name="theme-color" content="#09090B" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Syne:wght@700;800&display=swap" rel="stylesheet" />
  <title>Bhagat K S — Portfolio</title>
  <script>
    (function () {
      try {
        var saved = localStorage.getItem('theme');
        var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
        document.documentElement.setAttribute('data-theme', theme);
      } catch (e) {
        document.documentElement.setAttribute('data-theme', 'dark');
      }
      var params = new URLSearchParams(window.location.search);
      var redirect = params.get('p');
      if (redirect && redirect.startsWith('/')) {
        window.history.replaceState(null, '', redirect);
      }
    })();
  </script>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>
</html>
```

`vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

`public/404.html`:
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Redirecting…</title>
  <script>
    (function () {
      var target = window.location.pathname + window.location.search + window.location.hash;
      window.location.replace('/?p=' + encodeURIComponent(target));
    })();
  </script>
</head>
<body></body>
</html>
```

- [ ] **Step 6: Remove obsolete legacy files from old design**

Delete: `src/components/Preloader.jsx`, `src/components/CustomCursor.jsx`, `src/components/Scene.jsx`, `src/hooks/useAnimeOnScroll.js`, `src/data/portfolio.js`, `src/index.css`, `src/sections/About.jsx`, `src/sections/Skills.jsx`, `src/sections/Projects.jsx`, `src/sections/Experience.jsx`, `src/assets/project1.png`, `src/assets/project2.png`, `src/assets/project3.png`, `src/assets/project4.png`.

- [ ] **Step 7: Verify test harness passes and commit**

Run: `npm test`
Expected: `src/test/smoke.test.js` PASS (1 passed).

Commit:
```bash
git add -A
git commit -m "chore: configure Tailwind v4, Vitest, SPA fallback, and remove legacy bloat"
```

---

### Task 2: Curated Data Layer (`profile.js`, `projects.js`, `credentials.js`)

**Files:**
- Create: `src/test/projects.test.js`
- Create: `src/data/profile.js`
- Create: `src/data/projects.js`
- Create: `src/data/credentials.js`

**Interfaces:**
- Produces:
  - `src/data/profile.js`: `personalInfo`, `socialLinks`, `heroStats`, `disciplineMarquee`, `aboutBio`, `capabilityDomains`
  - `src/data/projects.js`: `flagshipProjects` (7 items), `archiveProjects` (13 items), `ARCHIVE_CATEGORIES`, `getProjectBySlug(slug)`, `getNextProject(slug)`
  - `src/data/credentials.js`: `publications`, `experienceItems`, `educationItem`, `certifications`, `workshops`

- [ ] **Step 1: Write failing data invariant tests (`src/test/projects.test.js`)**

```javascript
import { describe, it, expect } from 'vitest';
import {
  flagshipProjects,
  archiveProjects,
  ARCHIVE_CATEGORIES,
  getProjectBySlug,
  getNextProject,
} from '../data/projects';
import { personalInfo, socialLinks, capabilityDomains } from '../data/profile';
import { publications, experienceItems, educationItem, certifications, workshops } from '../data/credentials';

describe('portfolio data invariants', () => {
  const allProjects = [...flagshipProjects, ...archiveProjects];

  it('contains exactly 7 flagship and 13 archive projects (20 total)', () => {
    expect(flagshipProjects).toHaveLength(7);
    expect(archiveProjects).toHaveLength(13);
    expect(allProjects).toHaveLength(20);
  });

  it('excludes Quadrants / ML Model Swap completely', () => {
    const serialized = JSON.stringify(allProjects).toLowerCase();
    expect(serialized).not.toContain('quadrant');
    expect(serialized).not.toContain('modelswap');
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

  it('includes complete profile, social links, and credentials', () => {
    expect(personalInfo.resumeUrl).toBe('/Bhagat_KS_Resume.pdf');
    expect(socialLinks.map((s) => s.name)).toEqual(['GitHub', 'LinkedIn', 'Semantic Scholar']);
    expect(capabilityDomains).toHaveLength(4);
    expect(publications).toHaveLength(2);
    expect(experienceItems.length).toBeGreaterThanOrEqual(1);
    expect(educationItem.cgpa).toBe('8.54 / 10');
    expect(certifications).toHaveLength(4);
    expect(workshops).toHaveLength(2);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/test/projects.test.js`
Expected: FAIL because `../data/projects`, `../data/profile`, and `../data/credentials` do not exist yet.

- [ ] **Step 3: Implement `src/data/profile.js`**

```javascript
export const personalInfo = {
  name: 'Bhagat K S',
  monogram: 'BHAGAT // KS',
  headline: 'Building intelligent systems from silicon to browser.',
  subheadline:
    'Computer Science engineer specializing in AI/ML, Computer Vision, low-level systems (Rust & C23), robotics, and full-stack software.',
  email: 'bhagatks2678@gmail.com',
  location: 'Bengaluru, Karnataka',
  coordinates: 'BLR // 12.97°N 77.59°E',
  availability: 'Open to Engineering & Research Roles',
  resumeUrl: '/Bhagat_KS_Resume.pdf',
};

export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/Bhagat2678', handle: '@Bhagat2678', key: 'github' },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/bhagat-k-s-3a569032b/',
    handle: 'bhagat-k-s',
    key: 'linkedin',
  },
  {
    name: 'Semantic Scholar',
    url: 'https://www.semanticscholar.org/author/Bhagat-K-S/2408268696',
    handle: '2 Published Papers',
    key: 'scholar',
  },
];

export const heroStats = [
  { value: '20', label: 'Shipped Projects' },
  { value: '02', label: 'Published Papers' },
  { value: '8.54', label: 'B.E. CSE CGPA' },
];

export const disciplineMarquee = [
  'AI & ML SYSTEMS',
  'COMPUTER VISION',
  'EDGE LLM BENCHMARKING',
  'RUST & C23 SYSTEMS',
  'ROBOTICS & EMBEDDED',
  'FULL-STACK ARCHITECTURE',
];

export const aboutBio = [
  'I am a Computer Science Engineering student at Dayananda Sagar Academy of Technology and Management (CGPA 8.54 / 10) focused on engineering systems that move cleanly from research prototypes into real-world deployment.',
  'My work spans the full stack of modern computing: custom deep-learning and vision pipelines (YOLOv8, U-Net, ArcFace, Graph RAG), zero-dependency C23 desktop tools and Rust on-device LLM benchmarks, confined-space inspection robotics, and full-stack web platforms.',
  'Outside coursework, I have co-authored two published research papers (IEEE CSITSS 2025 & AIJFR 2025) and serve as Event Coordinator & Creative Designer at Maker Space DSATM, where I helped lead "The Edge of Intelligence" national hardware makeathon with 120+ participants.',
];

export const capabilityDomains = [
  {
    id: 'ai-ml',
    index: '01',
    title: 'AI, ML & Computer Vision',
    summary: 'Custom vision pipelines, retrieval-augmented intelligence, and on-device model evaluation.',
    skills: ['PyTorch', 'YOLOv8', 'OpenCV', 'U-Net & ResNet-18', 'ArcFace Embeddings', 'Graph RAG', 'ChromaDB', 'GPT-4o / LLMs'],
  },
  {
    id: 'systems',
    index: '02',
    title: 'Systems, Graphics & Hardware',
    summary: 'Zero-dependency native software, real-time 3D rendering, and embedded robotics control.',
    skills: ['Rust', 'C23 / C++17', 'OpenGL 3.3', 'Java 21 / JavaFX', 'ESP32 & Arduino', 'Android Telemetry', 'Linux'],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend & Data Architecture',
    summary: 'Structured APIs, relational/vector storage, async task queues, and containerized deploys.',
    skills: ['FastAPI', 'Django 6 & DRF', 'Node.js & Express', 'PostgreSQL & pgvector', 'MySQL & SQLite', 'Redis & Celery', 'Docker & AWS S3'],
  },
  {
    id: 'frontend',
    index: '04',
    title: 'Frontend & Creative Engineering',
    summary: 'Interactive interfaces, smooth scroll choreography, WebGL shaders, and desktop workspaces.',
    skills: ['React 19', 'TypeScript', 'Next.js 16', 'Tailwind CSS', 'Vite', 'Three.js / GLSL', 'GSAP', 'Electron'],
  },
];
```

- [ ] **Step 4: Implement `src/data/projects.js`**

Write all 7 `flagshipProjects` and 13 `archiveProjects` with factual details audited from the cloned repositories and resume (zero `Quadrants`, zero `#` URLs, private repos have `githubUrl: null`).

```javascript
export const ARCHIVE_CATEGORIES = [
  'All',
  'AI & ML',
  'Systems & Graphics',
  'Full-Stack',
  'Hardware & IoT',
];

export const flagshipProjects = [
  {
    index: '01',
    slug: 'armadrillo',
    title: 'ARMADRILLO',
    subtitle: 'Confined-Space Sewer & Pipe Inspection Crawler',
    year: '2026',
    domain: 'Robotics & Computer Vision',
    visibility: 'public',
    githubUrl: 'https://github.com/Achyut-MS/ARMADRILLO',
    liveUrl: null,
    role: 'Core Systems & Robotics Engineer (51 commits)',
    metric: '51 Commits · Field-Ready Inspection Pipeline',
    summary:
      'Autonomous/teleoperated pipe inspection crawler engineered to eliminate hazardous manual scavenging in India through ruggedized hardware, live vision telemetry, and an Android operator console.',
    challenge:
      'Manual entry into blocked sewers remains a lethal reality despite legal bans because commercial pipe-inspection crawlers are prohibitively expensive for municipal adoption. ARMADRILLO was designed to deliver reliable visual inspection and hazard navigation inside cramped, low-visibility pipes at a fraction of industrial cost.',
    architecture:
      'Combines an embedded crawler control stack with a live camera inspection pipeline and an Android field-operator interface. Modular telemetry, camera diagnostics, and mechanical drive control are decoupled so field operators can inspect pipe integrity remotely while logging defect frames for maintenance crews.',
    highlights: [
      'Engineered core control, telemetry, and computer-vision inspection modules across 51 commits.',
      'Built an Android operator companion for real-time low-latency crawler monitoring and control.',
      'Designed specifically for confined-space wet-environment inspection workflows in Indian municipal infrastructure.',
    ],
    stack: ['Python', 'Computer Vision', 'Android', 'Embedded Systems', 'Robotics'],
  },
  {
    index: '02',
    slug: 'ai-budget-benchmark',
    title: 'AI Budget Benchmark',
    subtitle: 'On-Device LLM Benchmark for Sub-₹10,000 Android Phones',
    year: '2026',
    domain: 'Edge AI & Rust Systems',
    visibility: 'private',
    githubUrl: null,
    liveUrl: null,
    role: 'Benchmark & Systems Contributor',
    metric: 'Rust Harness · <₹10k ($120) Device Target',
    summary:
      'Reproducible benchmark suite and dataset evaluating how small open-weight Large Language Models perform under the memory, thermal, and compute constraints of budget Android smartphones in India.',
    challenge:
      'Most on-device LLM benchmarks target flagship phones with 12–16 GB RAM, leaving a blind spot for the hundreds of millions of users running entry-level Android devices priced under ₹10,000 ($120). Teams deploying offline AI assistants need empirical latency, memory ceiling, and quality metrics on constrained hardware.',
    architecture:
      'Structured as a Rust workspace with modular crates for device orchestration, quantized model execution profiling, and structured result capture. Automated benchmark runs collect throughput, memory pressure, and response metrics into standardized evaluation reports.',
    highlights: [
      'Implemented Rust benchmarking modules targeting low-RAM Android hardware profiles.',
      'Structured reproducible evaluation configs and quantitative reporting across multiple small open LLMs.',
      'Measures real-world token throughput, startup overhead, and memory ceilings under budget constraints.',
    ],
    stack: ['Rust', 'Cargo Workspace', 'On-Device LLMs', 'Android Profiling', 'Benchmarking'],
  },
  {
    index: '03',
    slug: 'coffee-bean-tray-report',
    title: 'Coffee Bean Tray Report',
    subtitle: 'Pixel-Calibrated Coffee Bean Defect Detection & Grading',
    year: '2026',
    domain: 'Computer Vision & Deep Learning',
    visibility: 'public',
    githubUrl: 'https://github.com/Bhagat2678/coffee-bean',
    liveUrl: null,
    role: 'Computer Vision & Full-Stack Engineer',
    metric: '6,000+ Custom Images · ArUco Calibrated',
    summary:
      'AI-powered coffee quality inspection platform that measures, grades, and classifies defects across an entire tray of beans from a single top-down capture with front/back bean re-identification.',
    challenge:
      'Specialty coffee grading relies on slow, subjective manual inspection of hundreds of individual beans for size, color, density, and physical defects. Automating tray-level inspection requires sub-millimeter spatial accuracy and reliable matching of each bean when flipped between front and back captures.',
    architecture:
      'Uses an ArUco-marked tray template for pixel-accurate physical calibration, paired with segmentation and detection models (U-Net / YOLOv8 / ResNet-18) trained on 6,000+ custom images (~80% accuracy). ArcFace embeddings match individual beans across front and back captures, served through a FastAPI/Python backend and drag-and-drop React frontend.',
    highlights: [
      'Trained custom defect detection and grading pipelines on 6,000+ annotated coffee bean images.',
      'Integrated ArUco spatial calibration and ArcFace embeddings for front/back bean matching.',
      'Delivered automated bean counting, density estimation, color analysis, and interactive tray reports.',
    ],
    stack: ['PyTorch', 'YOLOv8', 'U-Net', 'ResNet-18', 'ArcFace', 'OpenCV', 'FastAPI', 'React'],
  },
  {
    index: '04',
    slug: 'bedrock',
    title: 'Bedrock',
    subtitle: 'Industrial Knowledge Intelligence & Graph RAG Platform',
    year: '2026',
    domain: 'AI/ML & Graph RAG',
    visibility: 'public',
    githubUrl: 'https://github.com/Bhagat2678/Bedrock',
    liveUrl: null,
    role: 'Lead Full-Stack & AI Systems Engineer',
    metric: 'Graph RAG · Failure Intelligence Engine',
    summary:
      'Operational intelligence platform for heavy industry that ingests maintenance manuals, incident reports, and equipment logs into a Graph RAG engine for rapid root-cause and failure analysis.',
    challenge:
      'Industrial facilities accumulate decades of unstructured maintenance logs, SOPs, and failure reports where critical causal relationships span multiple assets and documents. Standard flat-chunk vector search misses multi-hop equipment dependencies during urgent downtime investigations.',
    architecture:
      'Separates document ingestion, entity/relationship extraction, and hybrid Graph RAG retrieval inside a Python backend paired with an interactive React investigation workspace. Engineers can query failure modes, trace linked components, and inspect grounded source citations.',
    highlights: [
      'Architected end-to-end document ingestion and Graph RAG query workflows for industrial failure data.',
      'Built a clean React frontend for interactive knowledge exploration and root-cause traceability.',
      'Consolidated operational intelligence workflows into a modular backend + AI/ML service layout.',
    ],
    stack: ['Python', 'FastAPI', 'Graph RAG', 'LLMs', 'React', 'TypeScript'],
  },
  {
    index: '05',
    slug: 'evidence-chain',
    title: 'EvidenceChain (Mike-Ross)',
    subtitle: 'AI Legal Dispute Preparation & Evidence-Chain Builder',
    year: '2026',
    domain: 'Full-Stack Legal AI',
    visibility: 'public',
    githubUrl: 'https://github.com/Akshayweeby/Project-Mike-Ross-',
    liveUrl: null,
    role: 'Full-Stack & RAG Engineer',
    metric: '15+ Indian Laws · OCR + Automated PDF Dossiers',
    summary:
      'AI-assisted legal preparation platform helping self-represented litigants in India organize evidence, construct chronological timelines, and generate structured dispute dossiers grounded in Indian statutes.',
    challenge:
      'Self-represented litigants in tenant-landlord and freelance payment disputes struggle to turn scattered receipts, chats, and notices into legally coherent, well-cited documentation. Generic chatbots hallucinate statutes and cannot process multi-document evidence chains.',
    architecture:
      'Pairs a React 19 + TypeScript SPA with a Django 6 / Django REST Framework API, Celery async workers, AWS S3 storage, and PostgreSQL. GPT-4o and ChromaDB power retrieval workflows over a curated corpus of 15+ Indian laws, alongside OCR document extraction and ReportLab PDF dossier generation.',
    highlights: [
      'Built React 19 and Django 6 APIs supporting dispute classification, OCR ingestion, and timeline building.',
      'Integrated ChromaDB RAG over 15+ Indian statutes with grounded GPT-4o synthesis.',
      'Automated court-ready PDF evidence-chain generation using Celery workers and ReportLab.',
    ],
    stack: ['React 19', 'TypeScript', 'Django 6', 'DRF', 'GPT-4o', 'ChromaDB', 'Celery', 'PostgreSQL', 'AWS S3'],
  },
  {
    index: '06',
    slug: 'agentcraft',
    title: 'AgentCraft',
    subtitle: 'Telegram-Native AI Business Operations Platform',
    year: '2026',
    domain: 'AI SaaS & Full-Stack',
    visibility: 'public',
    githubUrl: 'https://github.com/Bhagat2678/AgentCraft',
    liveUrl: null,
    role: 'Creator & Full-Stack Architect (24 commits)',
    metric: 'Multi-Tenant SaaS · FastAPI + pgvector + Docker',
    summary:
      'AI SaaS platform enabling businesses to configure, deploy, and manage custom support and operations chatbots natively through Telegram and a modern web control plane.',
    challenge:
      'Small businesses need customizable, knowledge-grounded AI support assistants without managing complex cloud infrastructure or stitching together fragmented vector databases, auth layers, and messaging bots.',
    architecture:
      'Engineered with a FastAPI backend, PostgreSQL + pgvector for hybrid relational/semantic storage, Redis caching, and a React + TypeScript dashboard powered by Zustand and React Query—all packaged in Docker with GitHub Actions CI workflows.',
    highlights: [
      'Designed the PostgreSQL + pgvector schema, FastAPI services, and authentication layer.',
      'Built the React/TypeScript management frontend for chatbot configuration and knowledge ingestion.',
      'Containerized development and deployment pipelines with Docker and GitHub Actions.',
    ],
    stack: ['FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'pgvector', 'Redis', 'Docker', 'Zustand'],
  },
  {
    index: '07',
    slug: 'zero-dep-markdown',
    title: 'Zero-Dep Markdown Visualizer',
    subtitle: 'Pure C23 Cross-Platform Desktop Markdown Studio',
    year: '2026',
    domain: 'Systems Programming (C23)',
    visibility: 'public',
    githubUrl: 'https://github.com/Achyut-MS/soul-less-sages',
    liveUrl: null,
    role: 'Systems Engineer (25 commits)',
    metric: 'Zero Dependencies · Native Linux & Windows C23',
    summary:
      'Single-language C23 cross-platform desktop Markdown parser, renderer, and live visualizer with bidirectional sync—built from scratch with zero third-party libraries for the Zero Dependency Hackathon.',
    challenge:
      'Modern Markdown editors frequently bundle hundreds of megabytes of Electron and JavaScript dependencies for a fundamentally lightweight document workflow. Building a native, cross-platform live previewer with zero external libraries requires writing parsing, layout, rendering, and OS integration directly in C.',
    architecture:
      'Implemented purely in standard C23 with clean platform abstraction layers for Linux and Windows. Includes a custom Markdown tokenizer/AST pipeline, live bidirectional sync between editor and visual pane, and a dedicated C test suite.',
    highlights: [
      'Contributed 25 commits across C23 core architecture, rendering, and cross-platform polish.',
      'Achieved true zero-dependency compilation targeting both Linux and Windows.',
      'Delivered live bidirectional sync between raw Markdown source and visual preview.',
    ],
    stack: ['C23', 'Systems Programming', 'Custom Parser', 'Win32 / X11', 'Zero-Dep Architecture'],
  },
];

export const archiveProjects = [
  {
    slug: 'medikiosk-plus',
    title: 'MediKiosk+ (SIEG-VI)',
    year: '2026',
    category: 'Full-Stack',
    visibility: 'public',
    githubUrl: 'https://github.com/Bhagat2678/SIEG-VI',
    liveUrl: null,
    summary:
      'Healthcare self-service kiosk platform backed by a PostgreSQL 16 JSONB hybrid relational schema, SQLAlchemy 2.0, Alembic migrations, Docker Compose, and a React frontend.',
    highlights: [
      'Designed hybrid relational + JSONB PostgreSQL 16 schema with Alembic migrations.',
      'Containerized full-stack architecture with backend API and kiosk frontend.',
    ],
    stack: ['Python', 'PostgreSQL 16', 'SQLAlchemy 2.0', 'Alembic', 'React', 'Docker'],
  },
  {
    slug: 'underleaf',
    title: 'Underleaf',
    year: '2026',
    category: 'Systems & Graphics',
    visibility: 'private',
    githubUrl: null,
    liveUrl: null,
    summary:
      'Overleaf-style local-first Markdown project workspace built as a cross-platform Electron desktop application with structured project management and live preview.',
    highlights: [
      'Local-first project creation, workspace management, and live editing experience.',
      'Architected cleanly across Electron main/preload processes and React renderer.',
    ],
    stack: ['Electron', 'React', 'TypeScript', 'Node.js'],
  },
  {
    slug: 'medballast',
    title: 'MedBallast',
    year: '2026',
    category: 'Full-Stack',
    visibility: 'public',
    githubUrl: 'https://github.com/Adarsh-P-Thomson/MedBallast',
    liveUrl: null,
    summary:
      'Federated national health supply-chain platform (plus private admin portal) giving suppliers, hospitals, and pharmacies a shared operating layer with strict organization-scoped access.',
    highlights: [
      'Built on Next.js 16 App Router with organization-level isolation across healthcare stakeholders.',
      'Paired with a dedicated private administrative control plane.',
    ],
    stack: ['Next.js 16', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    slug: 'startup-showdown',
    title: 'Startup Showdown (PitchWars)',
    year: '2026',
    category: 'Full-Stack',
    visibility: 'public',
    githubUrl: 'https://github.com/Achyut-MS/PitchWars',
    liveUrl: null,
    summary:
      'Real-time 80-player live browser strategy game built for a school event where competing companies of five executive roles (CEO, CTO, CFO, CMO, COO) battle across 8 interactive rounds.',
    highlights: [
      'Supports up to 80 simultaneous players in one room with synchronized round state.',
      'Custom competition engine and responsive light/dark UI design system.',
    ],
    stack: ['Node.js', 'JavaScript', 'Real-Time State Engine', 'HTML/CSS'],
  },
  {
    slug: 'tech-treasure-hunt',
    title: 'Tech Treasure Hunt',
    year: '2026',
    category: 'Full-Stack',
    visibility: 'private',
    githubUrl: null,
    liveUrl: null,
    summary:
      'Mobile-first physical QR checkpoint treasure hunt web app where competing teams scan campus checkpoints, solve challenges, and track live rankings.',
    highlights: [
      'Built with Next.js, SQLite (`better-sqlite3`), and Drizzle ORM for reliable low-latency event hosting.',
      'Mobile-optimized checkpoint scanning and real-time leaderboard progression.',
    ],
    stack: ['Next.js', 'SQLite', 'Drizzle ORM', 'JavaScript'],
  },
  {
    slug: 'akshayanagara-f1-sim',
    title: 'Akshayanagara Lake F1 Simulator',
    year: '2026',
    category: 'Systems & Graphics',
    visibility: 'public',
    githubUrl: 'https://github.com/Akshayweeby/FCG_mini',
    liveUrl: null,
    summary:
      'C++17 & OpenGL 3.3 interactive 3D driving simulator modeled on the real Akshayanagara Lake aerial perimeter loop, complete with marked lanes, lake geometry, and vehicle rendering.',
    highlights: [
      'Built custom OpenGL 3.3 rendering pipeline, shaders, and track geometry in C++17.',
      'Modeled directly from aerial lake map references with cross-platform CMake build support.',
    ],
    stack: ['C++17', 'OpenGL 3.3', 'GLFW', 'GLAD', 'CMake'],
  },
  {
    slug: 'sky-cabin',
    title: 'Sky Cabin 3D',
    year: '2026',
    category: 'Systems & Graphics',
    visibility: 'private',
    githubUrl: null,
    liveUrl: null,
    summary:
      'Interactive 3D in-flight service simulation game written from scratch in pure C and OpenGL, featuring custom camera systems, clipping geometry, and cabin modeling.',
    highlights: [
      'Hand-built 3D cabin geometry, camera controller, and clipping modules in pure C.',
      'Developed as a computer graphics mini-project grounded in classical rendering algorithms.',
    ],
    stack: ['C', 'OpenGL', '3D Graphics', 'Makefile'],
  },
  {
    slug: 'bharat-lens',
    title: 'Bharat Lens',
    year: '2026',
    category: 'Full-Stack',
    visibility: 'private',
    githubUrl: null,
    liveUrl: null,
    summary:
      'Geospatial Indian district and geopolitical intelligence dashboard featuring smart viewport-aware district border rendering, smooth transitions, and Postgres/Redis-backed APIs.',
    highlights: [
      'Implemented smart district border visibility and smooth zoom-level fade transitions.',
      'Full-stack TypeScript architecture with PostgreSQL migrations and Redis caching.',
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Redis'],
  },
  {
    slug: 'medical-ml',
    title: 'MedicalML',
    year: '2026',
    category: 'AI & ML',
    visibility: 'public',
    githubUrl: 'https://github.com/arjunmk44/Medical-Project',
    liveUrl: null,
    summary:
      'Clinical dataset validation and medical machine learning platform engineered over a 33,698-file classified corpus with hardened clinical range validation and an Nginx-routed ML service.',
    highlights: [
      'Validated and hardened clinical datasets across 33,000+ classified medical files.',
      'Multi-service deployment with React frontend, API backend, Python ML service, and Nginx.',
    ],
    stack: ['Python', 'Machine Learning', 'React', 'Nginx', 'Data Validation'],
  },
  {
    slug: 'toll-evasion-detection',
    title: 'Toll Evasion Detection System',
    year: '2026',
    category: 'AI & ML',
    visibility: 'public',
    githubUrl: 'https://github.com/Bhagat2678/PBL-final',
    liveUrl: 'https://www.semanticscholar.org/author/Bhagat-K-S/2408268696',
    summary:
      'Java 21 & JavaFX MVC toll plaza management system integrating real-time OpenCV webcam vehicle capture, automated toll calculation, evasion tracking, and PostgreSQL transaction reporting.',
    highlights: [
      'Integrated live OpenCV webcam capture with MVC architecture in Java 21 and JavaFX.',
      'Backed by normalized PostgreSQL schemas and paired with published AIJFR 2025 research.',
    ],
    stack: ['Java 21', 'JavaFX', 'OpenCV', 'PostgreSQL', 'Maven', 'MVC'],
  },
  {
    slug: 'zenvest',
    title: 'Zenvest — Personal Finance Manager',
    year: '2026',
    category: 'Full-Stack',
    visibility: 'public',
    githubUrl: 'https://github.com/Aaarya2117/Zenvest',
    liveUrl: null,
    summary:
      'Full-stack personal finance management system for tracking transactions, budgets, wallets, recurring payments, financial goals, and spending analytics.',
    highlights: [
      'Designed normalized MySQL schemas with JWT + bcrypt authentication and Express REST APIs.',
      'Delivered spending analytics, budget utilization views, reminders, and data export.',
    ],
    stack: ['Node.js', 'Express.js', 'MySQL', 'JWT', 'bcrypt', 'JavaScript'],
  },
  {
    slug: 'gesture',
    title: 'Gesture Launcher Daemon',
    year: '2026',
    category: 'AI & ML',
    visibility: 'public',
    githubUrl: 'https://github.com/Bhagat2678/Gesture',
    liveUrl: null,
    summary:
      'Lightweight Python computer-vision background daemon mapping real-time hand gestures and custom hotkeys to configurable desktop actions via YAML.',
    highlights: [
      'Modular gesture recognizer, hotkey listener, and YAML-configurable action dispatcher.',
      'Runs cleanly as a lightweight desktop launcher daemon.',
    ],
    stack: ['Python', 'OpenCV', 'Computer Vision', 'YAML'],
  },
  {
    slug: 'rc-car',
    title: 'RC-CAR Embedded Controller',
    year: '2026',
    category: 'Hardware & IoT',
    visibility: 'public',
    githubUrl: 'https://github.com/Bhagat2678/RC-CAR',
    liveUrl: null,
    summary:
      'Arduino Uno embedded firmware decoding multi-channel FS-iA6B radio receiver signals for responsive motor and steering control on a custom RC vehicle.',
    highlights: [
      'Low-latency PWM signal decoding from FS-iA6B RF receiver on Arduino Uno.',
      'Clean embedded drive and steering control loop for hardware prototyping.',
    ],
    stack: ['Arduino Uno', 'C/C++', 'Embedded Systems', 'FS-iA6B RF'],
  },
];

export function getProjectBySlug(slug) {
  return flagshipProjects.find((project) => project.slug === slug) ?? null;
}

export function getNextProject(slug) {
  const idx = flagshipProjects.findIndex((project) => project.slug === slug);
  if (idx === -1) return flagshipProjects[0];
  return flagshipProjects[(idx + 1) % flagshipProjects.length];
}
```

- [ ] **Step 5: Implement `src/data/credentials.js`**

```javascript
export const publications = [
  {
    id: 'ieee-csitss-2025',
    year: '2025',
    title: 'Real-Time Maternal and Fetal Monitoring Using a Low-Cost fECG-Based System',
    venue:
      '9th International Conference on Computational System and Information Technology for Sustainable Solutions (CSITSS), IEEE',
    authors:
      'Vatsala G A, K A Vidya, Anirudh Aarya G R, Anushka Raj, Bhagat K S, Agarbattiwala Jaweriya Anis Shariff',
    summary:
      'Proposed a low-cost fetal heart rate monitoring system combining fECG sensors and signal processing techniques for real-time perinatal health monitoring.',
    url: 'https://www.semanticscholar.org/author/Bhagat-K-S/2408268696',
  },
  {
    id: 'aijfr-2025',
    year: '2025',
    title: 'A Study On Indian Toll Management',
    venue: 'Advanced International Journal for Research (AIJFR), E-ISSN: 3048-7641',
    authors:
      'Akshay Vishwanath Basavanalmath, Achyut Mallikarjun Sulikeri, Arjun M K, Bhagat K S, Deepthi Rajesh',
    summary:
      'Surveyed toll plaza architectures across capacity and LOS modeling, RFID/GPS-based toll collection, ANPR, AI/ML traffic prediction, and smart traffic management.',
    url: 'https://www.semanticscholar.org/author/Bhagat-K-S/2408268696',
  },
];

export const experienceItems = [
  {
    id: 'makerspace-dsatm',
    role: 'Event Coordinator & Creative Designer',
    organization: 'Maker Space DSATM',
    location: 'Bengaluru, Karnataka',
    period: 'Mar 2025 — Present',
    highlights: [
      'Core organizing committee member for "The Edge of Intelligence," a national-level hardware makeathon with 30 teams and 120+ participants.',
      'Coordinated 3-day event logistics, scheduling, participant support, and on-ground operations across faculty and student teams.',
      'Designed all event branding, promotional assets, and communication collateral.',
    ],
    tags: ['Hardware Makeathon', 'Creative Direction', 'Event Operations', 'Leadership'],
  },
];

export const educationItem = {
  degree: 'Bachelor of Engineering — Computer Science & Engineering',
  institution: 'Dayananda Sagar Academy of Technology and Management',
  location: 'Bengaluru, Karnataka',
  period: '2024 — 2028',
  cgpa: '8.54 / 10',
  focus: 'AI/ML, Computer Vision, Systems Programming, DBMS, Operating Systems, Computer Networks',
};

export const certifications = [
  { name: 'Cyber Security Foundation Certification', issuer: 'Infosys Springboard', date: 'Nov 2025' },
  { name: 'Database Management System Part 1', issuer: 'Infosys Springboard', date: 'Apr 2026' },
  { name: 'Git & GitHub: Working with Git Repositories', issuer: 'Infosys Springboard', date: 'May 2026' },
  { name: 'MATLAB Intermediate', issuer: 'Infosys Springboard', date: 'May 2026' },
];

export const workshops = [
  { name: 'ESP32 Hardware & IoT Workshop', host: 'Malgudi Technolabs' },
  { name: 'Humanoid Robotics Bootcamp', host: 'Acetians Technologies' },
];
```

- [ ] **Step 6: Run data tests and commit**

Run: `npx vitest run src/test/projects.test.js`
Expected: PASS (all 8 data invariant tests pass).

Commit:
```bash
git add src/data/profile.js src/data/projects.js src/data/credentials.js src/test/projects.test.js
git commit -m "feat: add curated portfolio data for 20 deduplicated projects and credentials"
```

---

### Task 3: Dual-Theme System (`tokens.css`, `index.css`, `ThemeContext.jsx`)

**Files:**
- Create: `src/test/theme.test.jsx`
- Create: `src/styles/tokens.css`
- Create: `src/styles/index.css`
- Create: `src/context/ThemeContext.jsx`

**Interfaces:**
- Produces:
  - `ThemeProvider({ children })`
  - `useTheme()` -> `{ theme: 'dark' | 'light', isDark: boolean, toggleTheme: () => void, setTheme: (t) => void }`
  - CSS custom properties on `:root` / `[data-theme="light"]`

- [ ] **Step 1: Write failing theme tests (`src/test/theme.test.jsx`)**

```jsx
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, useTheme } from '../context/ThemeContext';

function ThemeProbe() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme-value">{theme}</span>
      <button type="button" onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}

describe('ThemeContext', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('defaults to dark theme and syncs data-theme attribute', () => {
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>
    );
    expect(screen.getByTestId('theme-value')).toHaveTextContent('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('toggles between dark and light and persists to localStorage', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>
    );

    await user.click(screen.getByRole('button', { name: /toggle theme/i }));
    expect(screen.getByTestId('theme-value')).toHaveTextContent('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');

    await user.click(screen.getByRole('button', { name: /toggle theme/i }));
    expect(screen.getByTestId('theme-value')).toHaveTextContent('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('falls back safely to dark when localStorage contains an invalid value', () => {
    localStorage.setItem('theme', 'sepia');
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>
    );
    expect(screen.getByTestId('theme-value')).toHaveTextContent('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('handles storage read errors gracefully without crashing', () => {
    const spy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>
    );
    expect(screen.getByTestId('theme-value')).toHaveTextContent('dark');
    spy.mockRestore();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/test/theme.test.jsx`
Expected: FAIL because `../context/ThemeContext` does not exist yet.

- [ ] **Step 3: Create `src/styles/tokens.css` and `src/styles/index.css`**

`src/styles/tokens.css`:
```css
:root,
[data-theme='dark'] {
  color-scheme: dark;
  --bg-ground: #09090b;
  --bg-surface: #111114;
  --bg-elevated: #17171c;
  --bg-nav: rgba(9, 9, 11, 0.78);
  --ink-primary: #f4f1ea;
  --ink-secondary: #9e9a92;
  --ink-muted: #63605a;
  --border-hairline: rgba(244, 241, 234, 0.1);
  --border-strong: rgba(244, 241, 234, 0.24);
  --accent-signal: #ff4d2e;
  --accent-signal-ink: #09090b;
  --accent-telemetry: #2dd4bf;
  --grid-line: rgba(244, 241, 234, 0.05);
  --grain-opacity: 0.032;
  --shadow-card: 0 24px 60px rgba(0, 0, 0, 0.45);
}

[data-theme='light'] {
  color-scheme: light;
  --bg-ground: #f5f2eb;
  --bg-surface: #ffffff;
  --bg-elevated: #ece8de;
  --bg-nav: rgba(245, 242, 235, 0.84);
  --ink-primary: #111114;
  --ink-secondary: #5a5750;
  --ink-muted: #848078;
  --border-hairline: rgba(17, 17, 20, 0.12);
  --border-strong: rgba(17, 17, 20, 0.28);
  --accent-signal: #e63e1f;
  --accent-signal-ink: #ffffff;
  --accent-telemetry: #0f766e;
  --grid-line: rgba(17, 17, 20, 0.06);
  --grain-opacity: 0.025;
  --shadow-card: 0 18px 48px rgba(17, 17, 20, 0.08);
}
```

`src/styles/index.css`:
```css
@import 'tailwindcss';
@import './tokens.css';

@layer base {
  html {
    background-color: var(--bg-ground);
    color: var(--ink-primary);
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    scroll-behavior: auto;
  }

  body {
    margin: 0;
    background-color: var(--bg-ground);
    color: var(--ink-primary);
    overflow-x: hidden;
    transition: background-color 0.35s ease, color 0.35s ease;
  }

  ::selection {
    background-color: var(--accent-signal);
    color: var(--accent-signal-ink);
  }

  :focus-visible {
    outline: 2px solid var(--accent-signal);
    outline-offset: 3px;
  }
}

.font-display {
  font-family: 'Syne', sans-serif;
}

.font-mono-tech {
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
}

/* Subtle studio print grain overlay */
.studio-grain::before {
  content: '';
  position: fixed;
  inset: 0;
  z-index: 40;
  pointer-events: none;
  opacity: var(--grain-opacity);
  background-image: radial-gradient(var(--ink-primary) 0.55px, transparent 0.55px);
  background-size: 4px 4px;
}

/* Architectural fallback grid for TerrainCanvas */
.studio-grid-fallback {
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px),
    radial-gradient(circle at 72% 38%, color-mix(in srgb, var(--accent-signal) 18%, transparent), transparent 55%);
  background-size: 56px 56px, 56px 56px, 100% 100%;
}

@keyframes marquee-scroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.animate-marquee {
  display: flex;
  width: max-content;
  animation: marquee-scroll 28s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .animate-marquee {
    animation: none;
  }
}
```

- [ ] **Step 4: Implement `src/context/ThemeContext.jsx`**

```jsx
import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';

const ThemeContext = createContext(null);

function readInitialTheme() {
  try {
    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // Ignore restricted storage environments
  }
  const attr = document.documentElement.getAttribute('data-theme');
  return attr === 'light' ? 'light' : 'dark';
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(readInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#09090B' : '#F5F2EB');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  const setTheme = useCallback((next) => {
    if (next === 'dark' || next === 'light') {
      setThemeState(next);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === 'dark',
      toggleTheme,
      setTheme,
    }),
    [theme, toggleTheme, setTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}
```

- [ ] **Step 5: Run theme tests and commit**

Run: `npx vitest run src/test/theme.test.jsx`
Expected: PASS (4 passed).

Commit:
```bash
git add src/styles/tokens.css src/styles/index.css src/context/ThemeContext.jsx src/test/theme.test.jsx
git commit -m "feat: add dual Obsidian/Paper theme tokens and ThemeContext"
```

---

### Task 4: Interactive Studio Chrome (`TerrainCanvas.jsx`, `Navbar.jsx`, `MagneticCursorBadge.jsx`, `ScrollManager.jsx`)

**Files:**
- Create: `src/test/chrome.test.jsx`
- Create: `src/components/TerrainCanvas.jsx`
- Create: `src/components/Navbar.jsx`
- Create: `src/components/MagneticCursorBadge.jsx`
- Create: `src/components/ScrollManager.jsx`

**Interfaces:**
- Consumes: `useTheme` from `src/context/ThemeContext.jsx`, `personalInfo` from `src/data/profile.js`
- Produces:
  - `TerrainCanvas()` — WebGL GLSL topographic shader with theme-reactive uniforms and CSS fallback (`data-testid="terrain-fallback"` when WebGL unavailable/reduced motion)
  - `Navbar()` — floating header with theme toggle, nav links, resume download, mobile drawer
  - `MagneticCursorBadge()` — desktop hover badge listening for `[data-cursor-label]` elements
  - `ScrollManager()` — Lenis + ScrollTrigger sync and route/hash scroll handler

- [ ] **Step 1: Write failing chrome tests (`src/test/chrome.test.jsx`)**

```jsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import TerrainCanvas from '../components/TerrainCanvas';
import Navbar from '../components/Navbar';

describe('Studio Chrome', () => {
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/test/chrome.test.jsx`
Expected: FAIL because `TerrainCanvas` and `Navbar` do not exist yet.

- [ ] **Step 3: Implement `src/components/TerrainCanvas.jsx`**

Custom Three.js GLSL topographic displacement plane + glowing telemetry vertices that interpolate uniforms dynamically when `theme` switches between `'dark'` and `'light'`, respond smoothly to pointer velocity and scroll, pause when tab is hidden or scrolled out of view, and fall back gracefully to `.studio-grid-fallback`.

```jsx
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

const VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  varying float vElevation;
  varying float vDist;

  float wave(vec2 p, float t) {
    float n = sin(p.x * 0.42 + t * 0.65) * cos(p.y * 0.38 - t * 0.48) * 0.65;
    n += sin((p.x + p.y) * 0.25 - t * 0.35) * 0.45;
    n += cos(p.x * 0.9 - p.y * 0.7 + t * 0.28) * 0.18;
    return n;
  }

  void main() {
    vec3 pos = position;
    float pointerDist = length(pos.xy - uPointer * vec2(7.5, 4.2));
    float ripple = exp(-pointerDist * 0.32) * 1.15;
    float elev = wave(pos.xy + vec2(0.0, uScroll * 1.8), uTime) + ripple;
    pos.z += elev;

    vElevation = elev;
    vDist = pointerDist;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp(2.4 + ripple * 2.5, 1.5, 4.8);
  }
`;

const WIRE_FRAGMENT_SHADER = `
  uniform vec3 uLineColor;
  uniform vec3 uAccentColor;
  uniform float uBaseAlpha;
  varying float vElevation;
  varying float vDist;

  void main() {
    float peak = smoothstep(0.35, 1.45, vElevation);
    float focus = exp(-vDist * 0.35);
    vec3 col = mix(uLineColor, uAccentColor, clamp(peak * 0.55 + focus * 0.65, 0.0, 1.0));
    float alpha = clamp(uBaseAlpha + peak * 0.22 + focus * 0.35, 0.04, 0.85);
    gl_FragColor = vec4(col, alpha);
  }
`;

const POINT_FRAGMENT_SHADER = `
  uniform vec3 uAccentColor;
  uniform vec3 uTelemetryColor;
  varying float vElevation;
  varying float vDist;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float highlight = smoothstep(0.65, 1.4, vElevation);
    vec3 col = mix(uTelemetryColor, uAccentColor, smoothstep(4.0, 0.5, vDist));
    float alpha = (1.0 - d * 2.0) * (0.22 + highlight * 0.65);
    gl_FragColor = vec4(col, alpha);
  }
`;

function getThemeColors(theme) {
  if (theme === 'light') {
    return {
      line: new THREE.Color('#1A1A20'),
      accent: new THREE.Color('#E63E1F'),
      telemetry: new THREE.Color('#0F766E'),
      baseAlpha: 0.14,
    };
  }
  return {
    line: new THREE.Color('#F4F1EA'),
    accent: new THREE.Color('#FF4D2E'),
    telemetry: new THREE.Color('#2DD4BF'),
    baseAlpha: 0.13,
  };
}

function canInitWebGL() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return false;
  try {
    const testCanvas = document.createElement('canvas');
    return Boolean(testCanvas.getContext('webgl2') || testCanvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function TerrainCanvas() {
  const { theme } = useTheme();
  const containerRef = useRef(null);
  const uniformsRef = useRef(null);
  const [fallback, setFallback] = useState(() => !canInitWebGL());

  useEffect(() => {
    if (uniformsRef.current) {
      const palette = getThemeColors(theme);
      uniformsRef.current.uLineColor.value.copy(palette.line);
      uniformsRef.current.uAccentColor.value.copy(palette.accent);
      uniformsRef.current.uTelemetryColor.value.copy(palette.telemetry);
      uniformsRef.current.uBaseAlpha.value = palette.baseAlpha;
    }
  }, [theme]);

  useEffect(() => {
    if (fallback) return undefined;
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    let frameId;
    let disposed = false;

    try {
      const canvas = document.createElement('canvas');
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.display = 'block';
      container.innerHTML = '';
      container.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        48,
        (container.clientWidth || window.innerWidth) / (container.clientHeight || window.innerHeight),
        0.1,
        100
      );
      camera.position.set(0, -5.8, 6.4);
      camera.lookAt(0, 0.4, 0);

      const palette = getThemeColors(theme);
      const sharedUniforms = {
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uScroll: { value: 0 },
        uLineColor: { value: palette.line },
        uAccentColor: { value: palette.accent },
        uTelemetryColor: { value: palette.telemetry },
        uBaseAlpha: { value: palette.baseAlpha },
      };
      uniformsRef.current = sharedUniforms;

      const geometry = new THREE.PlaneGeometry(22, 14, 68, 44);
      const wireMaterial = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: WIRE_FRAGMENT_SHADER,
        uniforms: sharedUniforms,
        wireframe: true,
        transparent: true,
        depthWrite: false,
      });
      const wireMesh = new THREE.Mesh(geometry, wireMaterial);
      scene.add(wireMesh);

      const pointMaterial = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: POINT_FRAGMENT_SHADER,
        uniforms: sharedUniforms,
        transparent: true,
        depthWrite: false,
      });
      const points = new THREE.Points(geometry, pointMaterial);
      scene.add(points);

      const targetPointer = new THREE.Vector2(0, 0);
      let isVisible = true;

      const onPointerMove = (e) => {
        targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        targetPointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
      };

      const onScroll = () => {
        sharedUniforms.uScroll.value = Math.min(window.scrollY / 900, 2.5);
      };

      const onResize = () => {
        if (!container || disposed) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const onContextLost = (e) => {
        e.preventDefault();
        setFallback(true);
      };

      const io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.01 }
      );
      io.observe(container);

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize);
      canvas.addEventListener('webglcontextlost', onContextLost);

      const clock = new THREE.Clock();
      const renderLoop = () => {
        if (disposed) return;
        frameId = requestAnimationFrame(renderLoop);
        if (!isVisible || document.hidden) return;

        sharedUniforms.uTime.value = clock.getElapsedTime();
        sharedUniforms.uPointer.value.lerp(targetPointer, 0.06);
        renderer.render(scene, camera);
      };
      renderLoop();

      return () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        io.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        canvas.removeEventListener('webglcontextlost', onContextLost);
        geometry.dispose();
        wireMaterial.dispose();
        pointMaterial.dispose();
        renderer.dispose();
        uniformsRef.current = null;
      };
    } catch {
      return undefined;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fallback]);

  if (fallback) {
    return (
      <div
        data-testid="terrain-fallback"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studio-grid-fallback opacity-90"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
```

- [ ] **Step 4: Implement `src/components/Navbar.jsx`**

```jsx
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/profile';

const NAV_ITEMS = [
  { label: 'Work', hash: '#work' },
  { label: 'Archive', hash: '#archive' },
  { label: 'About', hash: '#about' },
  { label: 'Research', hash: '#research' },
  { label: 'Contact', hash: '#contact' },
];

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  const handleSectionClick = (e, hash) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/' + hash);
      return;
    }
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md transition-colors duration-300"
        style={{
          backgroundColor: 'var(--bg-nav)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div
          aria-hidden="true"
          className="h-[2px] origin-left transition-transform duration-75"
          style={{
            backgroundColor: 'var(--accent-signal)',
            transform: `scaleX(${progress})`,
          }}
        />
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8"
        >
          <Link
            to="/"
            className="font-mono-tech text-xs font-medium tracking-[0.22em] uppercase transition-colors hover:opacity-80"
            style={{ color: 'var(--ink-primary)' }}
          >
            {personalInfo.monogram}
          </Link>

          <ul className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.hash}>
                <a
                  href={`/${item.hash}`}
                  onClick={(e) => handleSectionClick(e, item.hash)}
                  className="font-mono-tech text-xs tracking-[0.14em] uppercase transition-colors hover:text-[var(--accent-signal)]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-[var(--accent-signal)]"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
              }}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-xs font-medium tracking-[0.1em] uppercase transition-opacity hover:opacity-90 sm:inline-flex"
              style={{
                backgroundColor: 'var(--accent-signal)',
                color: 'var(--accent-signal-ink)',
              }}
            >
              Resume <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border md:hidden"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
              }}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between px-6 pt-24 pb-10 md:hidden"
          style={{ backgroundColor: 'var(--bg-ground)' }}
        >
          <ul className="flex flex-col gap-5">
            {NAV_ITEMS.map((item, i) => (
              <li key={item.hash}>
                <a
                  href={`/${item.hash}`}
                  onClick={(e) => handleSectionClick(e, item.hash)}
                  className="flex items-baseline gap-4 font-display text-3xl font-extrabold tracking-tight"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  <span className="font-mono-tech text-xs" style={{ color: 'var(--accent-signal)' }}>
                    0{i + 1}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4 border-t pt-6" style={{ borderColor: 'var(--border-hairline)' }}>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-mono-tech text-xs font-medium tracking-[0.14em] uppercase"
              style={{
                backgroundColor: 'var(--accent-signal)',
                color: 'var(--accent-signal-ink)',
              }}
            >
              Download Resume <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="font-mono-tech text-xs" style={{ color: 'var(--ink-muted)' }}>
              {personalInfo.coordinates}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
```

- [ ] **Step 5: Implement `src/components/MagneticCursorBadge.jsx` and `src/components/ScrollManager.jsx`**

`src/components/MagneticCursorBadge.jsx`:
```jsx
import { useEffect, useState } from 'react';

export default function MagneticCursorBadge() {
  const [label, setLabel] = useState('');
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches ?? false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    return finePointer && !reduced;
  });

  useEffect(() => {
    if (!enabled) return undefined;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target?.closest?.('[data-cursor-label]');
      setLabel(target ? target.getAttribute('data-cursor-label') || '' : '');
    };

    const onLeave = () => setLabel('');

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled || !label) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] font-medium tracking-[0.14em] uppercase shadow-lg md:block"
      style={{
        transform: `translate3d(${pos.x + 18}px, ${pos.y + 18}px, 0)`,
        backgroundColor: 'var(--accent-signal)',
        color: 'var(--accent-signal-ink)',
      }}
    >
      {label}
    </div>
  );
}
```

`src/components/ScrollManager.jsx`:
```jsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    if (reduced) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    ScrollTrigger.refresh();
  }, [pathname, hash]);

  return null;
}
```

- [ ] **Step 6: Run chrome tests and commit**

Run: `npx vitest run src/test/chrome.test.jsx`
Expected: PASS (3 passed).

Commit:
```bash
git add src/components/TerrainCanvas.jsx src/components/Navbar.jsx src/components/MagneticCursorBadge.jsx src/components/ScrollManager.jsx src/test/chrome.test.jsx
git commit -m "feat: add interactive GLSL TerrainCanvas, floating Navbar, MagneticCursorBadge, and ScrollManager"
```

---

### Task 5: Bespoke Theme-Aware Artwork & Home Showcase (`ProjectArtwork.jsx`, `Hero.jsx`, `SelectedWork.jsx`)

**Files:**
- Create: `src/test/showcase.test.jsx`
- Create: `src/components/ProjectArtwork.jsx`
- Create: `src/sections/Hero.jsx`
- Create: `src/sections/SelectedWork.jsx`

**Interfaces:**
- Consumes: `personalInfo`, `heroStats`, `disciplineMarquee` (`src/data/profile.js`), `flagshipProjects` (`src/data/projects.js`), `TerrainCanvas` (`src/components/TerrainCanvas.jsx`)
- Produces:
  - `ProjectArtwork({ slug, title })` — theme-aware editorial technical SVG plate tailored to each of the 7 flagship slugs
  - `Hero()` — kinetic hero section
  - `SelectedWork()` — 7-item flagship case study showcase linking to `/work/:slug`

- [ ] **Step 1: Write failing showcase tests (`src/test/showcase.test.jsx`)**

```jsx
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
    expect(screen.getByRole('link', { name: /resume/i })).toHaveAttribute('href', '/Bhagat_KS_Resume.pdf');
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
      const links = screen.getAllByRole('link', { name: new RegExp(project.title, 'i') });
      expect(links.length).toBeGreaterThanOrEqual(1);
      for (const link of links) {
        expect(link).toHaveAttribute('href', `/work/${project.slug}`);
      }
      expect(screen.getByTestId(`artwork-${project.slug}`)).toBeInTheDocument();
    }
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/test/showcase.test.jsx`
Expected: FAIL because `Hero` and `SelectedWork` do not exist yet.

- [ ] **Step 3: Implement `src/components/ProjectArtwork.jsx`**

Creates 7 distinct, architectural SVG schematic art plates (pipe-crawler radar schematic for ARMADRILLO, Rust quantized throughput bars for AI Budget Benchmark, ArUco tray calibration grid + bean nodes for Coffee Bean, Graph RAG node-edge topology for Bedrock, legal evidence timeline/statute graph for EvidenceChain, Telegram node routing diagram for AgentCraft, C23 AST-to-pane bidirectional sync diagram for Zero-Dep Markdown Visualizer) — all styled strictly with CSS theme variables so they automatically look cohesive in both Obsidian Dark and Editorial Paper Light modes.

```jsx
export default function ProjectArtwork({ slug, title }) {
  const renderScene = () => {
    switch (slug) {
      case 'armadrillo':
        return (
          <g>
            {/* Pipe cross-section radar + crawler telemetry */}
            <circle cx="260" cy="170" r="118" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="4 6" />
            <circle cx="260" cy="170" r="82" fill="none" stroke="var(--accent-signal)" strokeWidth="1.5" opacity="0.85" />
            <circle cx="260" cy="170" r="42" fill="none" stroke="var(--accent-telemetry)" strokeWidth="1.2" />
            <line x1="115" y1="170" x2="405" y2="170" stroke="var(--border-hairline)" strokeWidth="1" />
            <line x1="260" y1="35" x2="260" y2="305" stroke="var(--border-hairline)" strokeWidth="1" />
            <rect x="230" y="150" width="60" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-signal)" strokeWidth="2" />
            <circle cx="260" cy="170" r="8" fill="var(--accent-signal)" />
            <path d="M360 88 L470 88 L495 112" fill="none" stroke="var(--accent-telemetry)" strokeWidth="1.2" />
            <text x="366" y="80" fill="var(--ink-secondary)" fontSize="11" fontFamily="JetBrains Mono">CAM // DEPTH 14.2M</text>
            <text x="42" y="294" fill="var(--ink-muted)" fontSize="11" fontFamily="JetBrains Mono">CRAWLER_TELEMETRY :: ACTIVE</text>
          </g>
        );
      case 'ai-budget-benchmark':
        return (
          <g>
            {/* Quantized LLM bars + Rust thermal/RAM budget gauge */}
            {[
              { y: 78, w: 330, label: 'QWEN-1.5B Q4', val: '18.4 tok/s', accent: true },
              { y: 128, w: 265, label: 'GEMMA-2B Q4', val: '13.1 tok/s', accent: false },
              { y: 178, w: 210, label: 'PHI-3 MINI', val: '9.6 tok/s', accent: false },
              { y: 228, w: 150, label: 'LLAMA-3B Q4', val: '6.8 tok/s', accent: false },
            ].map((bar) => (
              <g key={bar.label}>
                <text x="48" y={bar.y - 8} fill="var(--ink-secondary)" fontSize="10.5" fontFamily="JetBrains Mono">{bar.label}</text>
                <rect x="48" y={bar.y} width="370" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--border-hairline)" />
                <rect x="48" y={bar.y} width={bar.w} height="20" rx="3" fill={bar.accent ? 'var(--accent-signal)' : 'var(--accent-telemetry)'} opacity={bar.accent ? '0.92' : '0.45'} />
                <text x="430" y={bar.y + 14} fill="var(--ink-primary)" fontSize="10.5" fontFamily="JetBrains Mono">{bar.val}</text>
              </g>
            ))}
            <text x="48" y="294" fill="var(--ink-muted)" fontSize="11" fontFamily="JetBrains Mono">RUST_HARNESS // TARGET &lt;₹10K ANDROID</text>
          </g>
        );
      case 'coffee-bean-tray-report':
        return (
          <g>
            {/* ArUco corner markers + calibrated bean grid */}
            {[
              [48, 42],
              [476, 42],
              [48, 258],
              [476, 258],
            ].map(([x, y], idx) => (
              <g key={idx} transform={`translate(${x}, ${y})`}>
                <rect width="26" height="26" fill="none" stroke="var(--ink-primary)" strokeWidth="2" />
                <rect x="5" y="5" width="7" height="7" fill="var(--ink-primary)" />
                <rect x="14" y="14" width="7" height="7" fill="var(--accent-signal)" />
              </g>
            ))}
            <rect x="92" y="64" width="366" height="198" rx="8" fill="none" stroke="var(--border-strong)" strokeDasharray="5 5" />
            {[
              [148, 118, false],
              [216, 112, false],
              [286, 126, true],
              [356, 114, false],
              [412, 134, false],
              [162, 198, false],
              [238, 206, false],
              [318, 196, false],
              [392, 204, true],
            ].map(([cx, cy, defect], idx) => (
              <g key={idx}>
                <ellipse cx={cx} cy={cy} rx="18" ry="12" transform={`rotate(${(idx * 23) % 180} ${cx} ${cy})`} fill="var(--bg-elevated)" stroke={defect ? 'var(--accent-signal)' : 'var(--accent-telemetry)'} strokeWidth="1.8" />
                <rect x={cx - 24} y={cy - 18} width="48" height="36" fill="none" stroke={defect ? 'var(--accent-signal)' : 'var(--border-strong)'} strokeWidth="0.9" strokeDasharray="3 3" />
              </g>
            ))}
            <text x="92" y="294" fill="var(--ink-muted)" fontSize="11" fontFamily="JetBrains Mono">ARUCO_CALIB :: ARCFACE FRONT/BACK MATCH</text>
          </g>
        );
      case 'bedrock':
        return (
          <g>
            {/* Industrial Graph RAG topology */}
            {[
              [120, 110, 265, 165],
              [120, 235, 265, 165],
              [265, 165, 410, 95],
              [265, 165, 425, 230],
              [120, 110, 265, 65],
              [265, 65, 410, 95],
            ].map(([x1, y1, x2, y2], idx) => (
              <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke={idx < 3 ? 'var(--accent-signal)' : 'var(--border-strong)'} strokeWidth={idx < 3 ? '1.8' : '1.2'} />
            ))}
            {[
              [120, 110, 'ASSET_04', false],
              [120, 235, 'LOG_881', false],
              [265, 65, 'SOP_REF', false],
              [265, 165, 'ROOT_CAUSE', true],
              [410, 95, 'BEARING', false],
              [425, 230, 'ACTION', false],
            ].map(([cx, cy, lbl, primary]) => (
              <g key={lbl}>
                <circle cx={cx} cy={cy} r={primary ? 30 : 20} fill="var(--bg-surface)" stroke={primary ? 'var(--accent-signal)' : 'var(--accent-telemetry)'} strokeWidth={primary ? '2.2' : '1.4'} />
                <text x={cx} y={cy + 4} textAnchor="middle" fill="var(--ink-primary)" fontSize="9.5" fontFamily="JetBrains Mono">{lbl}</text>
              </g>
            ))}
            <text x="48" y="294" fill="var(--ink-muted)" fontSize="11" fontFamily="JetBrains Mono">GRAPH_RAG // MULTI-HOP FAILURE TRACE</text>
          </g>
        );
      case 'evidence-chain':
        return (
          <g>
            {/* Chronological evidence chain & statute cards */}
            <line x1="78" y1="165" x2="472" y2="165" stroke="var(--accent-signal)" strokeWidth="2" />
            {[
              { x: 96, tag: 'EXH-01', sub: 'OCR DOC' },
              { x: 212, tag: 'EXH-02', sub: 'TIMELINE' },
              { x: 328, tag: 'RAG-15', sub: 'STATUTES' },
              { x: 444, tag: 'PDF', sub: 'DOSSIER' },
            ].map((node, i) => (
              <g key={node.tag}>
                <circle cx={node.x} cy="165" r="8" fill={i === 2 ? 'var(--accent-signal)' : 'var(--accent-telemetry)'} />
                <rect x={node.x - 42} y={i % 2 === 0 ? 74 : 194} width="84" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x={node.x} y={i % 2 === 0 ? 100 : 220} textAnchor="middle" fill="var(--ink-primary)" fontSize="11" fontFamily="JetBrains Mono">{node.tag}</text>
                <text x={node.x} y={i % 2 === 0 ? 118 : 238} textAnchor="middle" fill="var(--ink-secondary)" fontSize="9.5" fontFamily="JetBrains Mono">{node.sub}</text>
              </g>
            ))}
            <text x="48" y="294" fill="var(--ink-muted)" fontSize="11" fontFamily="JetBrains Mono">EVIDENCE_CHAIN // 15+ INDIAN LAWS</text>
          </g>
        );
      case 'agentcraft':
        return (
          <g>
            {/* Telegram bot -> FastAPI -> pgvector hub */}
            <rect x="54" y="114" width="124" height="96" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-telemetry)" strokeWidth="1.5" />
            <text x="116" y="156" textAnchor="middle" fill="var(--ink-primary)" fontSize="11.5" fontFamily="JetBrains Mono">TELEGRAM</text>
            <text x="116" y="176" textAnchor="middle" fill="var(--ink-secondary)" fontSize="9.5" fontFamily="JetBrains Mono">BOT GATEWAY</text>

            <rect x="218" y="96" width="124" height="132" rx="10" fill="var(--bg-surface)" stroke="var(--accent-signal)" strokeWidth="2" />
            <text x="280" y="152" textAnchor="middle" fill="var(--ink-primary)" fontSize="12" fontFamily="JetBrains Mono">FASTAPI</text>
            <text x="280" y="174" textAnchor="middle" fill="var(--accent-signal)" fontSize="9.5" fontFamily="JetBrains Mono">AGENT CORE</text>

            <rect x="382" y="76" width="116" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
            <text x="440" y="116" textAnchor="middle" fill="var(--ink-primary)" fontSize="10.5" fontFamily="JetBrains Mono">PGVECTOR</text>

            <rect x="382" y="172" width="116" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
            <text x="440" y="212" textAnchor="middle" fill="var(--ink-primary)" fontSize="10.5" fontFamily="JetBrains Mono">REDIS</text>

            <line x1="178" y1="162" x2="218" y2="162" stroke="var(--accent-signal)" strokeWidth="1.8" />
            <line x1="342" y1="136" x2="382" y2="112" stroke="var(--border-strong)" strokeWidth="1.5" />
            <line x1="342" y1="188" x2="382" y2="208" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="54" y="294" fill="var(--ink-muted)" fontSize="11" fontFamily="JetBrains Mono">SAAS_CONTROL_PLANE // DOCKERIZED</text>
          </g>
        );
      default:
        return (
          <g>
            {/* Zero-Dep C23 Split Pane Bidirectional Sync */}
            <rect x="54" y="64" width="196" height="196" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
            <rect x="300" y="64" width="196" height="196" rx="8" fill="var(--bg-surface)" stroke="var(--accent-signal)" strokeWidth="1.8" />
            <text x="72" y="96" fill="var(--accent-telemetry)" fontSize="11" fontFamily="JetBrains Mono"># C23 AST</text>
            <text x="72" y="124" fill="var(--ink-secondary)" fontSize="10.5" fontFamily="JetBrains Mono">## zero-deps</text>
            <text x="72" y="152" fill="var(--ink-muted)" fontSize="10.5" fontFamily="JetBrains Mono">- win32 / x11</text>
            <text x="72" y="180" fill="var(--ink-muted)" fontSize="10.5" fontFamily="JetBrains Mono">- 0 KB npm</text>

            <path d="M258 148 L292 148 M284 141 L292 148 L284 155" fill="none" stroke="var(--accent-signal)" strokeWidth="1.8" />
            <path d="M292 174 L258 174 M266 167 L258 174 L266 181" fill="none" stroke="var(--accent-telemetry)" strokeWidth="1.8" />

            <rect x="320" y="92" width="110" height="14" rx="2" fill="var(--ink-primary)" opacity="0.85" />
            <rect x="320" y="120" width="146" height="8" rx="2" fill="var(--ink-secondary)" opacity="0.45" />
            <rect x="320" y="140" width="128" height="8" rx="2" fill="var(--ink-secondary)" opacity="0.45" />
            <rect x="320" y="168" width="152" height="58" rx="4" fill="var(--bg-elevated)" stroke="var(--border-hairline)" />
            <text x="54" y="294" fill="var(--ink-muted)" fontSize="11" fontFamily="JetBrains Mono">NATIVE_BINARY :: BIDIRECTIONAL SYNC</text>
          </g>
        );
    }
  };

  return (
    <div
      data-testid={`artwork-${slug}`}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border transition-colors duration-300"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <svg
        viewBox="0 0 550 330"
        role="img"
        aria-label={`${title} technical schematic visual`}
        className="h-full w-full"
      >
        <defs>
          <pattern id={`grid-${slug}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="var(--grid-line)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="550" height="330" fill={`url(#grid-${slug})`} />
        {renderScene()}
      </svg>
    </div>
  );
}
```

- [ ] **Step 4: Implement `src/sections/Hero.jsx`**

```jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import TerrainCanvas from '../components/TerrainCanvas';
import { disciplineMarquee, heroStats, personalInfo } from '../data/profile';

export default function Hero() {
  const rootRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    if (reduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-10"
    >
      <TerrainCanvas />

      {/* Subtle radial vignette for text legibility across Dark & Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 25% 45%, color-mix(in srgb, var(--bg-ground) 72%, transparent) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-12 sm:px-8">
        <div className="hero-reveal mb-8 flex flex-wrap items-center gap-4 font-mono-tech text-xs tracking-[0.16em] uppercase">
          <span
            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-primary)',
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--accent-telemetry)' }}
            />
            {personalInfo.availability}
          </span>
          <span style={{ color: 'var(--ink-secondary)' }}>{personalInfo.coordinates}</span>
        </div>

        <h1 className="hero-reveal font-display text-[clamp(3.2rem,10.5vw,8.75rem)] leading-[0.9] font-extrabold tracking-[-0.04em] uppercase">
          {personalInfo.name}
        </h1>

        <div className="hero-reveal mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-display text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
              {personalInfo.headline}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-secondary)' }}>
              {personalInfo.subheadline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-mono-tech text-xs font-medium tracking-[0.14em] uppercase transition-transform duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--accent-signal)',
                color: 'var(--accent-signal-ink)',
              }}
            >
              Selected Work <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 font-mono-tech text-xs font-medium tracking-[0.14em] uppercase transition-colors hover:border-[var(--accent-signal)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-primary)',
              }}
            >
              Resume PDF <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div
          className="hero-reveal mt-14 grid grid-cols-3 gap-6 border-t pt-7 sm:max-w-xl"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          {heroStats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 font-mono-tech text-[11px] tracking-[0.12em] uppercase" style={{ color: 'var(--ink-secondary)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Discipline marquee rail */}
      <div
        aria-hidden="true"
        className="relative z-10 overflow-hidden border-y py-3"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="animate-marquee gap-10 font-mono-tech text-xs tracking-[0.22em] uppercase" style={{ color: 'var(--ink-secondary)' }}>
          {[...disciplineMarquee, ...disciplineMarquee].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-10">
              <span>{item}</span>
              <span style={{ color: 'var(--accent-signal)' }}>//</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Implement `src/sections/SelectedWork.jsx`**

```jsx
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Lock } from 'lucide-react';
import { flagshipProjects } from '../data/projects';
import ProjectArtwork from '../components/ProjectArtwork';

gsap.registerPlugin(ScrollTrigger);

export default function SelectedWork() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    if (reduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.flagship-card').forEach((card) => {
        gsap.from(card, {
          y: 42,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="mb-16 flex flex-col justify-between gap-6 border-b pb-8 md:flex-row md:items-end" style={{ borderColor: 'var(--border-hairline)' }}>
        <div>
          <p className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
            01 // Selected Work
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
            Flagship Case Studies
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
          Seven engineered systems across robotics, edge AI, computer vision, Graph RAG, legal AI, SaaS, and pure C23. Click any project for its full breakdown.
        </p>
      </div>

      <div className="flex flex-col gap-20">
        {flagshipProjects.map((project, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <article
              key={project.slug}
              className="flagship-card group grid items-center gap-8 border-b pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <Link
                to={`/work/${project.slug}`}
                aria-label={`View case study: ${project.title}`}
                data-cursor-label="VIEW CASE ↗"
                className={`block transition-transform duration-300 group-hover:-translate-y-1 lg:col-span-7 ${
                  reversed ? 'lg:order-2' : ''
                }`}
              >
                <ProjectArtwork slug={project.slug} title={project.title} />
              </Link>

              <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                <div className="mb-4 flex flex-wrap items-center gap-3 font-mono-tech text-xs uppercase">
                  <span className="font-display text-2xl font-extrabold" style={{ color: 'var(--accent-signal)' }}>
                    {project.index}
                  </span>
                  <span style={{ color: 'var(--ink-secondary)' }}>{project.domain}</span>
                  <span
                    className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] tracking-[0.12em]"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      color: project.visibility === 'private' ? 'var(--ink-secondary)' : 'var(--accent-telemetry)',
                    }}
                  >
                    {project.visibility === 'private' && <Lock className="h-2.5 w-2.5" />}
                    {project.visibility}
                  </span>
                </div>

                <h3 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  <Link
                    to={`/work/${project.slug}`}
                    className="transition-colors hover:text-[var(--accent-signal)]"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-1.5 font-mono-tech text-xs tracking-[0.06em]" style={{ color: 'var(--ink-muted)' }}>
                  {project.metric}
                </p>

                <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border px-2.5 py-1 font-mono-tech text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7">
                  <Link
                    to={`/work/${project.slug}`}
                    className="inline-flex items-center gap-2 font-mono-tech text-xs font-medium tracking-[0.16em] uppercase transition-colors hover:text-[var(--accent-signal)]"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    Explore Case Study <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
```

- [ ] **Step 6: Run showcase tests and commit**

Run: `npx vitest run src/test/showcase.test.jsx`
Expected: PASS (2 passed).

Commit:
```bash
git add src/components/ProjectArtwork.jsx src/sections/Hero.jsx src/sections/SelectedWork.jsx src/test/showcase.test.jsx
git commit -m "feat: add bespoke theme-aware ProjectArtwork, Hero, and SelectedWork showcase"
```

---

### Task 6: Filterable Engineering Archive & About/Research Sections

**Files:**
- Create: `src/test/archive.test.jsx`
- Create: `src/sections/ProjectArchive.jsx`
- Create: `src/sections/AboutCapabilities.jsx`
- Create: `src/sections/ResearchExperience.jsx`

**Interfaces:**
- Consumes: `archiveProjects`, `ARCHIVE_CATEGORIES` (`src/data/projects.js`), `aboutBio`, `capabilityDomains` (`src/data/profile.js`), `publications`, `experienceItems`, `educationItem`, `certifications`, `workshops` (`src/data/credentials.js`)
- Produces: `ProjectArchive()`, `AboutCapabilities()`, `ResearchExperience()`

- [ ] **Step 1: Write failing archive & research tests (`src/test/archive.test.jsx`)**

```jsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProjectArchive from '../sections/ProjectArchive';
import ResearchExperience from '../sections/ResearchExperience';
import AboutCapabilities from '../sections/AboutCapabilities';

describe('ProjectArchive, AboutCapabilities, and ResearchExperience', () => {
  it('filters archive projects by category and expands public vs private details safely', async () => {
    const user = userEvent.setup();
    render(<ProjectArchive />);

    // All 13 visible initially
    expect(screen.getByText('MediKiosk+ (SIEG-VI)')).toBeInTheDocument();
    expect(screen.getByText('Underleaf')).toBeInTheDocument();
    expect(screen.queryByText(/quadrant/i)).not.toBeInTheDocument();

    // Filter to Systems & Graphics (3 repos: Underleaf, Akshayanagara F1, Sky Cabin)
    await user.click(screen.getByRole('button', { name: /systems & graphics/i }));
    expect(screen.getByText('Underleaf')).toBeInTheDocument();
    expect(screen.getByText('Sky Cabin 3D')).toBeInTheDocument();
    expect(screen.queryByText('Zenvest — Personal Finance Manager')).not.toBeInTheDocument();

    // Expand private repo -> shows Private Repository label and zero GitHub links
    await user.click(screen.getByRole('button', { name: /underleaf/i }));
    expect(screen.getByText(/local-first markdown project workspace/i)).toBeInTheDocument();
    expect(screen.getByText(/private repository/i)).toBeInTheDocument();

    // Expand public repo -> shows GitHub link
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
    expect(screen.getByText(/maker space dsatm/i)).toBeInTheDocument();
    expect(screen.getByText(/8\.54 \/ 10/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/test/archive.test.jsx`
Expected: FAIL because `ProjectArchive`, `AboutCapabilities`, and `ResearchExperience` do not exist yet.

- [ ] **Step 3: Implement `src/sections/ProjectArchive.jsx`**

```jsx
import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Lock } from 'lucide-react';
import { ARCHIVE_CATEGORIES, archiveProjects } from '../data/projects';

export default function ProjectArchive() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedSlug, setExpandedSlug] = useState(null);

  const visible =
    activeCategory === 'All'
      ? archiveProjects
      : archiveProjects.filter((p) => p.category === activeCategory);

  const countFor = (cat) =>
    cat === 'All' ? archiveProjects.length : archiveProjects.filter((p) => p.category === cat).length;

  return (
    <section
      id="archive"
      className="border-y py-24 sm:py-32"
      style={{
        borderColor: 'var(--border-hairline)',
        backgroundColor: 'var(--bg-surface)',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
              02 // Engineering Archive
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              Complete Project Index
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter archive by category">
            {ARCHIVE_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setExpandedSlug(null);
                  }}
                  aria-pressed={active}
                  className="rounded-full border px-4 py-2 font-mono-tech text-xs tracking-[0.08em] uppercase transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent-signal)' : 'var(--bg-ground)',
                    borderColor: active ? 'var(--accent-signal)' : 'var(--border-hairline)',
                    color: active ? 'var(--accent-signal-ink)' : 'var(--ink-secondary)',
                  }}
                >
                  {category} ({countFor(category)})
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y border-y" style={{ borderColor: 'var(--border-hairline)' }}>
          {visible.map((project) => {
            const isOpen = expandedSlug === project.slug;
            return (
              <div key={project.slug} style={{ borderColor: 'var(--border-hairline)' }}>
                <button
                  type="button"
                  onClick={() => setExpandedSlug(isOpen ? null : project.slug)}
                  aria-expanded={isOpen}
                  className="grid w-full grid-cols-12 items-center gap-4 px-2 py-5 text-left transition-colors hover:bg-[var(--bg-elevated)] sm:px-4"
                >
                  <span className="col-span-2 font-mono-tech text-xs sm:col-span-1" style={{ color: 'var(--ink-muted)' }}>
                    {project.year}
                  </span>
                  <span className="col-span-8 font-display text-lg font-bold tracking-tight sm:col-span-4 sm:text-xl">
                    {project.title}
                  </span>
                  <span className="hidden font-mono-tech text-xs sm:col-span-3 sm:block" style={{ color: 'var(--ink-secondary)' }}>
                    {project.category}
                  </span>
                  <span className="hidden truncate font-mono-tech text-xs md:col-span-2 md:block" style={{ color: 'var(--ink-muted)' }}>
                    {project.stack.slice(0, 2).join(' · ')}
                  </span>
                  <span className="col-span-2 flex items-center justify-end gap-2 sm:col-span-2">
                    <span
                      className="hidden items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] uppercase sm:inline-flex"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        color: project.visibility === 'private' ? 'var(--ink-secondary)' : 'var(--accent-telemetry)',
                      }}
                    >
                      {project.visibility === 'private' && <Lock className="h-2.5 w-2.5" />}
                      {project.visibility}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      style={{ color: 'var(--ink-secondary)' }}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div
                    className="grid gap-6 px-4 pb-6 pt-2 md:grid-cols-12"
                    style={{ backgroundColor: 'var(--bg-elevated)' }}
                  >
                    <div className="md:col-span-8 md:col-start-2">
                      <p className="text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                        {project.summary}
                      </p>
                      <ul className="mt-4 space-y-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                        {project.highlights.map((item) => (
                          <li key={item} className="flex gap-2.5">
                            <span style={{ color: 'var(--accent-signal)' }}>—</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border px-2.5 py-1 font-mono-tech text-[11px]"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--border-hairline)',
                              color: 'var(--ink-secondary)',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col items-start justify-end gap-2 md:col-span-3 md:items-end">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-xs font-medium tracking-[0.1em] uppercase transition-opacity hover:opacity-90"
                          style={{
                            backgroundColor: 'var(--accent-signal)',
                            color: 'var(--accent-signal-ink)',
                          }}
                        >
                          View on GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-mono-tech text-xs tracking-[0.1em] uppercase"
                          style={{
                            borderColor: 'var(--border-strong)',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          <Lock className="h-3.5 w-3.5" /> Private Repository
                        </span>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-tech text-xs underline underline-offset-4"
                          style={{ color: 'var(--accent-telemetry)' }}
                        >
                          Related Paper <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Implement `src/sections/AboutCapabilities.jsx`**

```jsx
import { aboutBio, capabilityDomains } from '../data/profile';

export default function AboutCapabilities() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
            03 // About & Capabilities
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Research rigor meets production craft.
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
            {aboutBio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {capabilityDomains.map((domain) => (
            <div
              key={domain.id}
              className="flex flex-col justify-between rounded-2xl border p-6 transition-colors hover:border-[var(--border-strong)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div>
                <div className="flex items-center justify-between font-mono-tech text-xs">
                  <span style={{ color: 'var(--accent-signal)' }}>{domain.index}</span>
                  <span style={{ color: 'var(--ink-muted)' }}>DOMAIN</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold tracking-tight">{domain.title}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {domain.summary}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {domain.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border px-2.5 py-1 font-mono-tech text-[11px]"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Implement `src/sections/ResearchExperience.jsx`**

```jsx
import { ArrowUpRight, Award, BookOpen, GraduationCap } from 'lucide-react';
import {
  certifications,
  educationItem,
  experienceItems,
  publications,
  workshops,
} from '../data/credentials';

export default function ResearchExperience() {
  return (
    <section
      id="research"
      className="border-y py-24 sm:py-32"
      style={{
        borderColor: 'var(--border-hairline)',
        backgroundColor: 'var(--bg-surface)',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14">
          <p className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
            04 // Research & Credentials
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Publications, Leadership & Education
          </h2>
        </div>

        {/* Published Research */}
        <div className="mb-16">
          <div className="mb-6 flex items-center gap-2 font-mono-tech text-xs tracking-[0.16em] uppercase" style={{ color: 'var(--ink-secondary)' }}>
            <BookOpen className="h-4 w-4" style={{ color: 'var(--accent-telemetry)' }} />
            Published Papers ({publications.length})
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {publications.map((paper) => (
              <article
                key={paper.id}
                className="flex flex-col justify-between rounded-2xl border p-6 sm:p-7"
                style={{
                  backgroundColor: 'var(--bg-ground)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div>
                  <span className="font-mono-tech text-xs" style={{ color: 'var(--accent-signal)' }}>
                    {paper.year} // PUBLISHED
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight">
                    {paper.title}
                  </h3>
                  <p className="mt-2 font-mono-tech text-xs leading-relaxed" style={{ color: 'var(--accent-telemetry)' }}>
                    {paper.venue}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {paper.summary}
                  </p>
                  <p className="mt-3 font-mono-tech text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    Authors: {paper.authors}
                  </p>
                </div>
                <div className="mt-6">
                  <a
                    href={paper.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium tracking-[0.12em] uppercase transition-colors hover:text-[var(--accent-signal)]"
                  >
                    Semantic Scholar <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Experience + Education */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            {experienceItems.map((exp) => (
              <div
                key={exp.id}
                className="rounded-2xl border p-6 sm:p-7"
                style={{
                  backgroundColor: 'var(--bg-ground)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs">
                  <span style={{ color: 'var(--accent-signal)' }}>{exp.organization}</span>
                  <span style={{ color: 'var(--ink-muted)' }}>{exp.period}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">{exp.role}</h3>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span style={{ color: 'var(--accent-signal)' }}>—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div
              className="rounded-2xl border p-6 sm:p-7"
              style={{
                backgroundColor: 'var(--bg-ground)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs">
                <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--accent-telemetry)' }}>
                  <GraduationCap className="h-4 w-4" /> EDUCATION
                </span>
                <span style={{ color: 'var(--ink-muted)' }}>{educationItem.period}</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold tracking-tight">{educationItem.degree}</h3>
              <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {educationItem.institution} · {educationItem.location}
              </p>
              <p className="mt-3 font-mono-tech text-xs" style={{ color: 'var(--ink-primary)' }}>
                CGPA: <span style={{ color: 'var(--accent-signal)' }}>{educationItem.cgpa}</span>
              </p>
            </div>
          </div>

          <div
            className="flex flex-col justify-between rounded-2xl border p-6 sm:p-7 lg:col-span-5"
            style={{
              backgroundColor: 'var(--bg-ground)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-xs tracking-[0.16em] uppercase" style={{ color: 'var(--ink-secondary)' }}>
                <Award className="h-4 w-4" style={{ color: 'var(--accent-signal)' }} />
                Certifications
              </div>
              <ul className="mt-4 divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                {certifications.map((cert) => (
                  <li key={cert.name} className="py-3 first:pt-0">
                    <p className="text-sm font-semibold">{cert.name}</p>
                    <p className="mt-0.5 font-mono-tech text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {cert.issuer} · {cert.date}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t pt-5" style={{ borderColor: 'var(--border-hairline)' }}>
              <p className="font-mono-tech text-xs tracking-[0.16em] uppercase" style={{ color: 'var(--ink-secondary)' }}>
                Hands-On Workshops
              </p>
              <ul className="mt-3 space-y-2">
                {workshops.map((w) => (
                  <li key={w.name} className="text-sm">
                    <span className="font-medium">{w.name}</span>{' '}
                    <span className="font-mono-tech text-xs" style={{ color: 'var(--ink-muted)' }}>
                      — {w.host}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 6: Run archive & research tests and commit**

Run: `npx vitest run src/test/archive.test.jsx`
Expected: PASS (2 passed).

Commit:
```bash
git add src/sections/ProjectArchive.jsx src/sections/AboutCapabilities.jsx src/sections/ResearchExperience.jsx src/test/archive.test.jsx
git commit -m "feat: add ProjectArchive filter/accordion, AboutCapabilities, and ResearchExperience sections"
```

---

### Task 7: Contact Form & Editorial Footer (`Contact.jsx`, `Footer.jsx`)

**Files:**
- Create: `src/test/contact.test.jsx`
- Create: `src/sections/Contact.jsx`
- Create: `src/sections/Footer.jsx`

**Interfaces:**
- Consumes: `personalInfo`, `socialLinks` (`src/data/profile.js`), `@emailjs/browser`
- Produces: `Contact({ emailConfig })` (defaults to `import.meta.env.VITE_EMAILJS_*` so tests can inject config deterministically), `Footer()`

- [ ] **Step 1: Write failing contact tests (`src/test/contact.test.jsx`)**

```jsx
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import emailjs from '@emailjs/browser';
import Contact from '../sections/Contact';

vi.mock('@emailjs/browser', () => ({
  default: {
    sendForm: vi.fn(),
  },
}));

describe('Contact section', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders all 3 social links including Semantic Scholar and copies email', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<Contact />);
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', 'https://github.com/Bhagat2678');
    expect(screen.getByRole('link', { name: /linkedin/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /semantic scholar/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /copy email/i }));
    expect(writeText).toHaveBeenCalledWith('bhagatks2678@gmail.com');
  });

  it('shows graceful fallback with direct mailto link when EmailJS env vars are missing', async () => {
    const user = userEvent.setup();
    render(<Contact emailConfig={{ serviceId: '', templateId: '', publicKey: '' }} />);

    await user.type(screen.getByLabelText(/name/i), 'Ada');
    await user.type(screen.getByLabelText(/email/i), 'ada@example.com');
    await user.type(screen.getByLabelText(/message/i), 'Hello!');
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(emailjs.sendForm).not.toHaveBeenCalled();
    expect(screen.getByRole('link', { name: /email directly/i })).toHaveAttribute(
      'href',
      'mailto:bhagatks2678@gmail.com'
    );
  });

  it('submits through EmailJS and handles success and error states', async () => {
    const user = userEvent.setup();
    const cfg = { serviceId: 'svc', templateId: 'tpl', publicKey: 'key' };
    emailjs.sendForm.mockResolvedValueOnce({ status: 200 });

    render(<Contact emailConfig={cfg} />);
    await user.type(screen.getByLabelText(/name/i), 'Ada');
    await user.type(screen.getByLabelText(/email/i), 'ada@example.com');
    await user.type(screen.getByLabelText(/message/i), 'Great work!');
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(emailjs.sendForm).toHaveBeenCalledTimes(1);
    expect(await screen.findByText(/message sent/i)).toBeInTheDocument();

    emailjs.sendForm.mockRejectedValueOnce(new Error('Network error'));
    await user.type(screen.getByLabelText(/name/i), 'Ada');
    await user.type(screen.getByLabelText(/email/i), 'ada@example.com');
    await user.type(screen.getByLabelText(/message/i), 'Retry');
    await user.click(screen.getByRole('button', { name: /send message|message sent/i }));

    expect(await screen.findByText(/delivery failed/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/test/contact.test.jsx`
Expected: FAIL because `Contact` does not match the new implementation/props yet.

- [ ] **Step 3: Implement `src/sections/Contact.jsx` and `src/sections/Footer.jsx`**

`src/sections/Contact.jsx`:
```jsx
import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { FaBookOpen, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { personalInfo, socialLinks } from '../data/profile';

const SOCIAL_ICONS = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  scholar: FaBookOpen,
};

function resolveEmailConfig(override) {
  if (override) return override;
  return {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
  };
}

export default function Contact({ emailConfig }) {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error | unconfigured
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cfg = resolveEmailConfig(emailConfig);
    if (!cfg.serviceId || !cfg.templateId || !cfg.publicKey) {
      setStatus('unconfigured');
      return;
    }

    setStatus('sending');
    try {
      await emailjs.sendForm(cfg.serviceId, cfg.templateId, formRef.current, cfg.publicKey);
      setStatus('success');
      formRef.current?.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="mb-14">
        <p className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
          05 // Contact
        </p>
        <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight uppercase sm:text-6xl">
          Let&apos;s build something real.
        </h2>
      </div>

      <div className="grid gap-12 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-8 lg:col-span-5">
          <div className="space-y-5">
            <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Open to AI/ML, Computer Vision, Systems, and Full-Stack roles, research collaborations, and ambitious product builds.
            </p>

            <div
              className="flex items-center justify-between gap-3 rounded-xl border p-4"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-signal)' }} />
                <span className="truncate font-mono-tech text-xs sm:text-sm">{personalInfo.email}</span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-tech text-[11px] uppercase transition-colors hover:border-[var(--accent-signal)]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="flex items-center gap-3 font-mono-tech text-xs" style={{ color: 'var(--ink-secondary)' }}>
              <MapPin className="h-4 w-4" style={{ color: 'var(--accent-telemetry)' }} />
              <span>{personalInfo.location}</span>
            </div>
          </div>

          <div className="grid gap-3">
            {socialLinks.map((social) => {
              const Icon = SOCIAL_ICONS[social.key];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="flex items-center justify-between rounded-xl border px-4 py-3.5 transition-colors hover:border-[var(--accent-signal)]"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <span className="flex items-center gap-3">
                    {Icon && <Icon className="h-4 w-4" style={{ color: 'var(--accent-signal)' }} />}
                    <span className="font-display text-sm font-bold">{social.name}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-tech text-xs" style={{ color: 'var(--ink-secondary)' }}>
                    {social.handle} <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border p-6 sm:p-8 lg:col-span-7"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-2 block font-mono-tech text-xs uppercase" style={{ color: 'var(--ink-secondary)' }}>
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="from_name"
                required
                placeholder="Your name"
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent-signal)]"
                style={{
                  backgroundColor: 'var(--bg-ground)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-primary)',
                }}
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block font-mono-tech text-xs uppercase" style={{ color: 'var(--ink-secondary)' }}>
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="from_email"
                required
                placeholder="you@domain.com"
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent-signal)]"
                style={{
                  backgroundColor: 'var(--bg-ground)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-primary)',
                }}
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="mb-2 block font-mono-tech text-xs uppercase" style={{ color: 'var(--ink-secondary)' }}>
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="Role, collaboration, or project idea"
              className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent-signal)]"
              style={{
                backgroundColor: 'var(--bg-ground)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--ink-primary)',
              }}
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-2 block font-mono-tech text-xs uppercase" style={{ color: 'var(--ink-secondary)' }}>
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              placeholder="Tell me what you are building..."
              className="w-full resize-y rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent-signal)]"
              style={{
                backgroundColor: 'var(--bg-ground)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--ink-primary)',
              }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-mono-tech text-xs font-medium tracking-[0.14em] uppercase transition-opacity hover:opacity-90 disabled:opacity-60"
              style={{
                backgroundColor: 'var(--accent-signal)',
                color: 'var(--accent-signal-ink)',
              }}
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'} <Send className="h-3.5 w-3.5" />
            </button>

            {status === 'success' && (
              <p role="status" className="font-mono-tech text-xs" style={{ color: 'var(--accent-telemetry)' }}>
                Message sent — I&apos;ll get back to you soon.
              </p>
            )}

            {status === 'error' && (
              <p role="alert" className="font-mono-tech text-xs" style={{ color: 'var(--accent-signal)' }}>
                Delivery failed — please retry or email {personalInfo.email}.
              </p>
            )}

            {status === 'unconfigured' && (
              <p role="status" className="font-mono-tech text-xs" style={{ color: 'var(--ink-secondary)' }}>
                Form relay not configured locally.{' '}
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="underline underline-offset-4"
                  style={{ color: 'var(--accent-signal)' }}
                >
                  Email directly
                </a>
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
```

`src/sections/Footer.jsx`:
```jsx
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/profile';

export default function Footer() {
  return (
    <footer className="border-t py-8" style={{ borderColor: 'var(--border-hairline)' }}>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 font-mono-tech text-xs sm:flex-row sm:px-8" style={{ color: 'var(--ink-muted)' }}>
        <p>© {new Date().getFullYear()} {personalInfo.name} · Engineered in Bengaluru</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-1.5 uppercase tracking-[0.14em] transition-colors hover:text-[var(--accent-signal)]"
          style={{ color: 'var(--ink-secondary)' }}
        >
          Back to top <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Run contact tests and commit**

Run: `npx vitest run src/test/contact.test.jsx`
Expected: PASS (3 passed).

Commit:
```bash
git add src/sections/Contact.jsx src/sections/Footer.jsx src/test/contact.test.jsx
git commit -m "feat: rework Contact with EmailJS config guard, copy email, and editorial Footer"
```

---

### Task 8: Pages, App Routing & Full-Branch Verification

**Files:**
- Create: `src/test/routing.test.jsx`
- Create: `src/pages/HomePage.jsx`
- Create: `src/pages/CaseStudyPage.jsx`
- Create: `src/pages/NotFoundPage.jsx`
- Modify: `src/App.jsx`
- Modify: `src/main.jsx`

**Interfaces:**
- Consumes: all sections (`Hero`, `SelectedWork`, `ProjectArchive`, `AboutCapabilities`, `ResearchExperience`, `Contact`, `Footer`), `Navbar`, `MagneticCursorBadge`, `ScrollManager`, `ThemeProvider`, `ProjectArtwork`, `getProjectBySlug`, `getNextProject`
- Produces: Complete routed application (`AppRoutes` exported separately for clean `MemoryRouter` testing; default `App` wraps in `BrowserRouter`)

- [ ] **Step 1: Write failing routing tests (`src/test/routing.test.jsx`)**

```jsx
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

  it('renders a public flagship case study with GitHub link and next project wrap', () => {
    render(
      <MemoryRouter initialEntries={['/work/zero-dep-markdown']}>
        <AppShell />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { level: 1, name: /zero-dep markdown visualizer/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view repository/i })).toHaveAttribute(
      'href',
      'https://github.com/Achyut-MS/soul-less-sages'
    );
    expect(screen.getByRole('link', { name: /armadrillo/i })).toHaveAttribute('href', '/work/armadrillo');
  });

  it('renders a private flagship case study with Private Repository badge and no GitHub link', () => {
    render(
      <MemoryRouter initialEntries={['/work/ai-budget-benchmark']}>
        <AppShell />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { level: 1, name: /ai budget benchmark/i })).toBeInTheDocument();
    expect(screen.getByText(/private repository/i)).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /view repository/i })).not.toBeInTheDocument();
  });

  it('renders NotFoundPage for unknown /work/:slug paths', () => {
    render(
      <MemoryRouter initialEntries={['/work/does-not-exist']}>
        <AppShell />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /return home/i })).toHaveAttribute('href', '/');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/test/routing.test.jsx`
Expected: FAIL because `AppShell` and pages do not exist yet.

- [ ] **Step 3: Implement `src/pages/HomePage.jsx`, `src/pages/CaseStudyPage.jsx`, and `src/pages/NotFoundPage.jsx`**

`src/pages/HomePage.jsx`:
```jsx
import Hero from '../sections/Hero';
import SelectedWork from '../sections/SelectedWork';
import ProjectArchive from '../sections/ProjectArchive';
import AboutCapabilities from '../sections/AboutCapabilities';
import ResearchExperience from '../sections/ResearchExperience';
import Contact from '../sections/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <ProjectArchive />
      <AboutCapabilities />
      <ResearchExperience />
      <Contact />
    </>
  );
}
```

`src/pages/CaseStudyPage.jsx`:
```jsx
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from 'lucide-react';
import { getNextProject, getProjectBySlug } from '../data/projects';
import ProjectArtwork from '../components/ProjectArtwork';
import NotFoundPage from './NotFoundPage';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const nextProject = getNextProject(project.slug);

  return (
    <article className="mx-auto max-w-5xl px-5 pt-28 pb-24 sm:px-8">
      <div className="mb-10 flex items-center justify-between font-mono-tech text-xs uppercase">
        <Link
          to="/#work"
          className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent-signal)]"
          style={{ color: 'var(--ink-secondary)' }}
        >
          <ArrowLeft className="h-4 w-4" /> All Selected Work
        </Link>
        <span style={{ color: 'var(--accent-signal)' }}>{project.index} / 07</span>
      </div>

      <header>
        <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs uppercase">
          <span style={{ color: 'var(--accent-telemetry)' }}>{project.domain}</span>
          <span style={{ color: 'var(--ink-muted)' }}>·</span>
          <span style={{ color: 'var(--ink-secondary)' }}>{project.year}</span>
        </div>

        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-3 text-lg sm:text-xl" style={{ color: 'var(--ink-secondary)' }}>
          {project.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-xs font-medium tracking-[0.12em] uppercase transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent-signal)',
                color: 'var(--accent-signal-ink)',
              }}
            >
              View Repository <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-mono-tech text-xs tracking-[0.12em] uppercase"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-secondary)',
              }}
            >
              <Lock className="h-3.5 w-3.5" /> Private Repository
            </span>
          )}
        </div>
      </header>

      <div className="mt-10">
        <ProjectArtwork slug={project.slug} title={project.title} />
      </div>

      <dl
        className="mt-10 grid gap-6 border-y py-6 sm:grid-cols-3"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div>
          <dt className="font-mono-tech text-[11px] uppercase" style={{ color: 'var(--ink-muted)' }}>
            Role
          </dt>
          <dd className="mt-1 text-sm font-medium">{project.role}</dd>
        </div>
        <div>
          <dt className="font-mono-tech text-[11px] uppercase" style={{ color: 'var(--ink-muted)' }}>
            Key Signal
          </dt>
          <dd className="mt-1 text-sm font-medium">{project.metric}</dd>
        </div>
        <div>
          <dt className="font-mono-tech text-[11px] uppercase" style={{ color: 'var(--ink-muted)' }}>
            Visibility
          </dt>
          <dd className="mt-1 font-mono-tech text-sm uppercase">{project.visibility}</dd>
        </div>
      </dl>

      <div className="mt-12 space-y-12">
        <section>
          <h2 className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
            01 // The Challenge
          </h2>
          <p className="mt-3 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-secondary)' }}>
            {project.challenge}
          </p>
        </section>

        <section>
          <h2 className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
            02 // Architecture & Engineering
          </h2>
          <p className="mt-3 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-secondary)' }}>
            {project.architecture}
          </p>
        </section>

        <section>
          <h2 className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
            03 // Key Outcomes
          </h2>
          <ul className="mt-4 space-y-3 text-base leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span style={{ color: 'var(--accent-signal)' }}>—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border px-3 py-1.5 font-mono-tech text-xs"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-secondary)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Next project banner */}
      <div className="mt-20 border-t pt-10" style={{ borderColor: 'var(--border-hairline)' }}>
        <p className="font-mono-tech text-xs tracking-[0.18em] uppercase" style={{ color: 'var(--ink-muted)' }}>
          Next Case Study
        </p>
        <Link
          to={`/work/${nextProject.slug}`}
          className="mt-3 flex items-center justify-between gap-4 rounded-2xl border p-6 transition-colors hover:border-[var(--accent-signal)] sm:p-8"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div>
            <span className="font-mono-tech text-xs" style={{ color: 'var(--accent-signal)' }}>
              {nextProject.index} // {nextProject.domain}
            </span>
            <p className="mt-1 font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
              {nextProject.title}
            </p>
          </div>
          <ArrowRight className="h-6 w-6 shrink-0" style={{ color: 'var(--accent-signal)' }} />
        </Link>
      </div>
    </article>
  );
}
```

`src/pages/NotFoundPage.jsx`:
```jsx
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[72vh] max-w-3xl flex-col items-start justify-center px-5 pt-28 pb-20 sm:px-8">
      <p className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
        404 // Route Not Found
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
        Page not found
      </h1>
      <p className="mt-4 text-base" style={{ color: 'var(--ink-secondary)' }}>
        The case study or page you requested doesn&apos;t exist or has moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono-tech text-xs font-medium tracking-[0.14em] uppercase"
        style={{
          backgroundColor: 'var(--accent-signal)',
          color: 'var(--accent-signal-ink)',
        }}
      >
        <ArrowLeft className="h-4 w-4" /> Return Home
      </Link>
    </section>
  );
}
```

- [ ] **Step 4: Update `src/App.jsx` and `src/main.jsx`**

`src/App.jsx`:
```jsx
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import MagneticCursorBadge from './components/MagneticCursorBadge';
import ScrollManager from './components/ScrollManager';
import Footer from './sections/Footer';
import HomePage from './pages/HomePage';
import CaseStudyPage from './pages/CaseStudyPage';
import NotFoundPage from './pages/NotFoundPage';

export function AppShell() {
  return (
    <ThemeProvider>
      <div className="studio-grain min-h-screen">
        <ScrollManager />
        <MagneticCursorBadge />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/work/:slug" element={<CaseStudyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
```

`src/main.jsx`:
```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

- [ ] **Step 5: Run full verification suite (`npm test`, `npm run lint`, `npm run build`) and commit**

Run inside `GitHub\portfolio`:
1. `npm test` — Expected: all test suites PASS (0 failures).
2. `npm run lint` — Expected: 0 errors, 0 warnings.
3. `npm run build` — Expected: clean production bundle in `dist/` with 0 build errors.

Commit:
```bash
git add src/pages/ src/App.jsx src/main.jsx src/test/routing.test.jsx
git commit -m "feat: wire HomePage, CaseStudyPage, NotFoundPage, and full portfolio router"
```
