<div align="center">

# BHAGAT K S — Portfolio

**Interactive creative-studio portfolio showcasing work across AI/ML, Computer Vision, Rust & C23 systems, robotics, and full-stack engineering.**

[![Live Site](https://img.shields.io/badge/Live_Site-Vercel-09090B?style=for-the-badge&logo=vercel&logoColor=FF4D2E)](https://portfolio-bhagat2678s-projects.vercel.app)
[![React 19](https://img.shields.io/badge/React_19-09090B?style=for-the-badge&logo=react&logoColor=2DD4BF)](https://react.dev)
[![Vite 7](https://img.shields.io/badge/Vite_7-09090B?style=for-the-badge&logo=vite&logoColor=FF4D2E)](https://vite.dev)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_v4-09090B?style=for-the-badge&logo=tailwindcss&logoColor=2DD4BF)](https://tailwindcss.com)
[![Three.js](https://img.shields.io/badge/Three.js_GLSL-09090B?style=for-the-badge&logo=threedotjs&logoColor=F4F1EA)](https://threejs.org)

</div>

---

## Highlights

- **Dual Studio Theme System** — Instant switching between **Obsidian Studio** (Dark) and **Editorial Paper** (Light) with pre-paint flash prevention, `localStorage` persistence, and WCAG AA contrast tokens.
- **Interactive GLSL Terrain Centerpiece** — Custom Three.js wireframe + telemetry particle shader that reacts to cursor movement, scroll depth, and theme changes. Dynamically code-split with a graceful CSS architectural grid fallback for reduced motion or non-WebGL devices.
- **Unified Choreography** — Smooth scroll and reveal timelines coordinated through `Lenis` + `GSAP ScrollTrigger` with full `prefers-reduced-motion` support.
- **7 Flagship Case Studies (`/work/:slug`)** — Dedicated architectural breakdowns with bespoke theme-aware technical SVG visuals and looping Next Project navigation.
- **Filterable Engineering Archive** — Category-filtered accordion index across **16 shipped projects** (`AI & ML`, `Systems & Tools`, `Full-Stack`, `Hardware & IoT`) with clean handling for private repositories.
- **Research, Experience & Contact** — Showcases 2 published papers (IEEE CSITSS 2025 & AIJFR 2025), Maker Space DSATM leadership, DSATM B.E. CSE (8.7 CGPA), Infosys Springboard certifications, click-to-copy email, and an EmailJS contact form with graceful fallback.

---

## Featured Case Studies

| # | Project | Domain | Visibility |
| :- | :--- | :--- | :--- |
| `01` | [**ARMADRILLO**](https://github.com/Achyut-MS/ARMADRILLO) | Robotics & Computer Vision | Public |
| `02` | **AI Budget Benchmark** | Edge AI & Rust Systems | Private |
| `03` | [**Coffee Bean Tray Report**](https://github.com/Bhagat2678/coffee-bean) | Computer Vision & Deep Learning | Public |
| `04` | [**Bedrock**](https://github.com/Bhagat2678/Bedrock) | AI/ML & Graph RAG | Public |
| `05` | [**EvidenceChain (Mike-Ross)**](https://github.com/Akshayweeby/Project-Mike-Ross-) | Full-Stack Legal AI | Public |
| `06` | [**AgentCraft**](https://github.com/Bhagat2678/AgentCraft) | AI SaaS & Full-Stack | Public |
| `07` | [**Zero-Dep Markdown Visualizer**](https://github.com/Achyut-MS/soul-less-sages) | Systems Programming (C23) | Public |

---

## Architecture

```text
src/
├── context/        # ThemeContext (Obsidian/Paper) & ScrollContext (Lenis + ScrollTrigger)
├── data/           # Decoupled profile, 16 deduplicated projects, publications & credentials
├── components/     # TerrainCanvas (GLSL), Navbar, MagneticCursorBadge, ProjectArtwork
├── sections/       # Hero, SelectedWork, ProjectArchive, AboutCapabilities, ResearchExperience, Contact, Footer
├── pages/          # HomePage, lazy-loaded CaseStudyPage (/work/:slug) & NotFoundPage
├── styles/         # Dual-theme tokens.css & Tailwind v4 index.css
├── utils/          # Same-origin SPA redirect sanitizer
└── test/           # Vitest + React Testing Library suite (32 tests)
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Run test suite (Vitest + Testing Library)
npm test

# Lint & production build
npm run lint
npm run build
```

### Optional EmailJS Environment Variables

Create a `.env.local` file to enable live form submissions (if omitted, the form gracefully falls back to a direct `mailto:` link):

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

---

<div align="center">
  <sub>Built by <a href="https://github.com/Bhagat2678">Bhagat K S</a> · Bengaluru, India</sub>
</div>
