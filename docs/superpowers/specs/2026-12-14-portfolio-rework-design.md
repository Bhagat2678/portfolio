# Portfolio Website Major Rework — Design Specification

**Date:** 2026-12-14
**Repository:** `Bhagat2678/portfolio`
**Owner:** Bhagat K S

---

## 1. Purpose, Audience & Success Criteria

### Intent
Transform the existing `portfolio` website from a dark purple/cyan glassmorphic resume template (featuring only 5 projects with placeholder links) into a **Bold Creative Studio / Interactive Showcase** serving as Bhagat K S's primary personal hub across recruiters/hiring managers, technical peers/collaborators, and freelance/product-building opportunities.

### Success Criteria
- Distinct editorial-studio visual identity with **both Dark ("Obsidian Studio") and Light ("Editorial Paper") themes**, instant load (no 2.5s blocking preloader), and a bespoke interactive **Three.js GLSL** centerpiece.
- Complete, accurate showcase of **20 deduplicated projects** audited from Bhagat's real repositories (**7 Flagship Case Studies** at `/work/:slug` + **13 Filterable Archive Projects**), with `Quadrants` excluded and private repositories presented safely with high-level summaries and a `"Private"` badge (no secrets, no broken links, no `#` placeholder URLs).
- Full representation of Education (DSATM BE CSE, 8.54 CGPA), Experience (Maker Space DSATM), Research Publications (IEEE CSITSS 2025 & AIJFR 2025 with direct Semantic Scholar links), Certifications & Workshops, downloadable PDF resume, and working EmailJS contact form.
- Clean modular React 19 + Vite 7 architecture with a unified motion engine (`GSAP + ScrollTrigger + Lenis`), zero redundant animation libraries, automated Vitest verification, and clean static build/lint.

---

## 2. Visual Identity & Dual-Theme System

### Theme Modes
Stored in `localStorage` (`theme: 'dark' | 'light'`), applied via `<html data-theme="dark | light">`, defaulting to `'dark'` (or user's persisted preference). An inline pre-paint script in `index.html` applies `data-theme` before React mounts to eliminate flash of wrong theme.

| Token | Dark ("Obsidian Studio") | Light ("Editorial Paper") | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-ground` | `#09090B` | `#F5F2EB` | Page canvas background |
| `--bg-surface` | `#111114` | `#FFFFFF` | Cards, panels, archive drawer |
| `--bg-elevated` | `#17171C` | `#ECE8DE` | Hovered rows, pills, secondary surfaces |
| `--ink-primary` | `#F4F1EA` | `#111114` | Headings, primary copy |
| `--ink-secondary` | `#9E9A92` | `#5A5750` | Body descriptions, metadata |
| `--ink-muted` | `#63605A` | `#848078` | Hairline labels, disabled/secondary meta |
| `--border-hairline` | `rgba(244, 241, 234, 0.10)` | `rgba(17, 17, 20, 0.12)` | 1px studio dividers & borders |
| `--border-strong` | `rgba(244, 241, 234, 0.22)` | `rgba(17, 17, 20, 0.26)` | Hover borders, active frames |
| `--accent-signal` | `#FF4D2E` | `#E63E1F` | Primary studio CTA, active accents, editorial highlights |
| `--accent-signal-ink` | `#09090B` | `#FFFFFF` | Text on signal accent buttons |
| `--accent-telemetry` | `#2DD4BF` | `#0F766E` | Live status dots, technical/public telemetry pills |

A subtle CSS noise grain overlay (`opacity: 0.03` dark / `0.025` light, `pointer-events: none`) adds tactile print/studio depth without harming legibility.

### Typography (Google Fonts)
- **Display (`--font-display`):** `Syne` (weights 700, 800) — kinetic hero headline, section titles, oversized numeric indices (`01`–`07`), case study titles.
- **Body (`--font-body`):** `Plus Jakarta Sans` (weights 400, 500, 600, 700) — prose, descriptions, form labels, navigation.
- **Technical (`--font-mono`):** `JetBrains Mono` (weights 400, 500) — indices, dates, coordinates (`BLR // 12.97°N, 77.59°E`), stack tags, visibility badges.

### Interactive WebGL Centerpiece (`TerrainCanvas.jsx`)
- Built directly with `three` on a managed `<canvas>` ref (no React Three Fiber overhead).
- Renders a subtle architectural wireframe + point-cloud topographic elevation field driven by custom GLSL vertex/fragment shaders (simplex/trig multi-octave wave displacement).
- Reacts smoothly (via damped lerp) to pointer position/velocity and scroll progress.
- Dynamically interpolates shader uniforms (`uBaseColor`, `uLineColor`, `uAccentColor`) when switching between Dark and Light themes.
- Performance & safety: capped pixel ratio `Math.min(window.devicePixelRatio, 2)`, paused via `document.visibilitychange` and `IntersectionObserver`, wrapped in `try/catch` + `webglcontextlost` handling, with clean fallback to a static CSS architectural grid when WebGL is unavailable or `prefers-reduced-motion: reduce` is enabled.

### Load & Pointer Interaction
- **No blocking preloader:** Hero typography and canvas reveal immediately (<400ms GSAP entrance).
- **Native cursor preserved:** `cursor: none` is completely removed. On desktop hover-capable pointers (`(hover: hover) and (pointer: fine)`), `MagneticCursorBadge.jsx` displays a smooth non-blocking contextual pill (`VIEW CASE ↗`, `EXPLORE`) when hovering flagship cards.

---

## 3. Page Architecture & Scroll Choreography

### Persistent Shell
- **`Navbar.jsx`**: Minimal fixed studio header with `BHAGAT // KS` home link, anchor links (`Work`, `Archive`, `About`, `Research`, `Contact`), accessible **Dark/Light theme toggle button**, `Resume ↗` download link (`/Bhagat_KS_Resume.pdf`), top 2px scroll-progress bar, and mobile full-screen navigation drawer.
- **`ScrollManager.jsx`**: Synchronizes `Lenis` smooth scroll with `GSAP ScrollTrigger` (`lenis.on('scroll', ScrollTrigger.update)`), disables smooth scroll when `prefers-reduced-motion: reduce` is active, and resets scroll cleanly on route navigation (or scrolls to hash targets like `/#projects` when returning from a case study).

### Route Map (`react-router-dom`)
- `/` — `HomePage.jsx`
- `/work/:slug` — `CaseStudyPage.jsx`
- `*` — `NotFoundPage.jsx`
- Static hosting SPA fallback: `vercel.json` rewrite + `public/404.html` redirect paired with a lightweight query-restore script in `index.html` so direct refreshes on `/work/:slug` succeed on Vercel, Netlify, and GitHub Pages.

### Home Page Sections (`/`)
1. **`Hero.jsx`**
   - Full-viewport interactive `TerrainCanvas` backdrop.
   - Top telemetry rail: availability/status dot + `BENGALURU, IN // 12.97°N 77.59°E`.
   - Kinetic `Syne` display headline (`BHAGAT K S`) + crisp positioning subhead covering AI/ML, Computer Vision, Systems/Hardware, and Full-Stack engineering.
   - Infinite subtle monospace discipline marquee (`AI & ML SYSTEMS · COMPUTER VISION · RUST & C23 · ROBOTICS · FULL-STACK`).
   - Primary CTA (`Selected Work ↓`), secondary CTA (`Resume PDF ↗`), and proof bar (`20 Projects`, `2 Publications`, `8.54 CGPA`).
2. **`SelectedWork.jsx`**
   - Asymmetric alternating showcase of the **7 Flagship Projects**.
   - Each card displays: oversized index (`01`–`07`), bespoke theme-aware `ProjectArtwork` visual plate, domain & visibility badge (`Public` / `Private`), title, concise impact summary, key metric/highlight, primary tech pills, and link to `/work/:slug`.
   - Scroll-triggered reveal animations via GSAP ScrollTrigger.
3. **`ProjectArchive.jsx`**
   - Filterable studio index for the **13 Archive Projects**.
   - Filter pills: `All`, `AI & ML`, `Systems & Graphics`, `Full-Stack`, `Hardware & IoT` (with live item counts).
   - Interactive accordion rows showing year, title, domain, stack summary, and `Public`/`Private` pill. Clicking a row expands full project summary, key highlights, complete tech stack, and a working `GitHub ↗` link for public repos or a `Private Repository` label for private repos.
4. **`AboutCapabilities.jsx`**
   - Concise editorial bio highlighting DSATM CSE (8.54 CGPA), bridging research with real-world deployed systems across AI/CV, low-level systems, hardware, and full-stack apps.
   - Structured 4-domain **Capabilities Matrix** (`AI, ML & Computer Vision`, `Systems, Graphics & Hardware`, `Backend & Data Architecture`, `Frontend & Creative Engineering`) listing concrete technologies instead of arbitrary percentage skill bars.
5. **`ResearchExperience.jsx`**
   - **Published Research (2 papers):**
     - *Real-Time Maternal and Fetal Monitoring Using a Low-Cost fECG-Based System* — IEEE CSITSS 2025 (with co-authors and Semantic Scholar link).
     - *A Study On Indian Toll Management* — AIJFR 2025, E-ISSN: 3048-7641 (with co-authors and Semantic Scholar link).
   - **Experience & Education:** Maker Space DSATM (*Event Coordinator & Creative Designer*, Mar 2025–Present; national hardware makeathon *"The Edge of Intelligence"*, 30 teams, 120+ participants) and DSATM (*B.E. Computer Science & Engineering*, 2024–2028, CGPA 8.54/10).
   - **Certifications & Workshops:** 4 Infosys Springboard certifications (Cyber Security Foundation, DBMS Part 1, Git & GitHub, MATLAB Intermediate) + ESP32 Workshop (Malgudi Technolabs) & Humanoid Robotics Bootcamp (Acetians Technologies).
6. **`Contact.jsx` & `Footer.jsx`**
   - Oversized closing CTA (`LET'S BUILD SOMETHING REAL`).
   - Direct click-to-copy email (`bhagatks2678@gmail.com`), location (`Bengaluru, Karnataka`), and complete social links (`GitHub`, `LinkedIn`, `Semantic Scholar` — all with working icons).
   - Preserved **EmailJS** contact form (`from_name`, `from_email`, `subject`, `message`) with clean sending/success/error feedback and graceful fallback if `VITE_EMAILJS_*` environment variables are unconfigured.
   - Editorial footer with copyright, theme status, and back-to-top anchor.

### Dedicated Case Study View (`/work/:slug`)
- Back navigation (`← All Work`) + project index (`01 / 07`).
- Hero header with title, tagline, visibility badge, external GitHub button (public repos only), and bespoke full-width `ProjectArtwork` showcase.
- Metadata rail: Year, Domain, Visibility, Role/Contribution, Stack.
- Structured editorial sections: **01 · The Challenge**, **02 · Architecture & Engineering**, **03 · Highlights & Outcomes**.
- Bottom **Next Project →** interactive banner looping cleanly through all 7 flagships.

---

## 4. Curated Content Inventory (20 Unique Projects)

Overlapping repositories merged: `Bedrock` + `Mhmm.ai`, `coffee-bean` + `coffee-beans`, `Project-Mike-Ross-` + `Mike-Ross`, `PBL-final` + `Toll_evasion`, `MedBallast` + `MedBallast-admin`. Excluded per user request: `Quadrants`.

### Flagship Projects (7)

| # | Slug | Title | Visibility | Category | GitHub URL |
| :- | :--- | :--- | :--- | :--- | :--- |
| 01 | `armadrillo` | ARMADRILLO — Sewer Inspection Crawler | Public | Robotics & Vision | `https://github.com/Achyut-MS/ARMADRILLO` |
| 02 | `ai-budget-benchmark` | AI Budget Benchmark | Private | Edge AI & Rust | `null` |
| 03 | `coffee-bean-tray-report` | Coffee Bean Tray Report | Public | Computer Vision | `https://github.com/Bhagat2678/coffee-bean` |
| 04 | `bedrock` | Bedrock — Industrial Knowledge Intelligence | Public | AI/ML & Graph RAG | `https://github.com/Bhagat2678/Bedrock` |
| 05 | `evidence-chain` | EvidenceChain (Mike-Ross) | Public | Full-Stack Legal AI | `https://github.com/Akshayweeby/Project-Mike-Ross-` |
| 06 | `agentcraft` | AgentCraft — Telegram-Native AI Ops | Public | AI SaaS | `https://github.com/Bhagat2678/AgentCraft` |
| 07 | `zero-dep-markdown` | Zero-Dep Markdown Visualizer | Public | Systems (C23) | `https://github.com/Achyut-MS/soul-less-sages` |

### Archive Projects (13)

| Title | Visibility | Category | GitHub URL |
| :--- | :--- | :--- | :--- |
| MediKiosk+ (SIEG-VI) | Public | Full-Stack | `https://github.com/Bhagat2678/SIEG-VI` |
| Underleaf | Private | Systems & Graphics | `null` |
| MedBallast | Public (+ Private Admin) | Full-Stack | `https://github.com/Adarsh-P-Thomson/MedBallast` |
| Startup Showdown (PitchWars) | Public | Full-Stack | `https://github.com/Achyut-MS/PitchWars` |
| Tech Treasure Hunt | Private | Full-Stack | `null` |
| Akshayanagara Lake F1 Simulator | Public | Systems & Graphics | `https://github.com/Akshayweeby/FCG_mini` |
| Sky Cabin | Private | Systems & Graphics | `null` |
| Bharat Lens | Private | Full-Stack | `null` |
| MedicalML | Public | AI & ML | `https://github.com/arjunmk44/Medical-Project` |
| Toll Evasion Detection System | Public | AI & ML | `https://github.com/Bhagat2678/PBL-final` |
| Zenvest | Public | Full-Stack | `https://github.com/Aaarya2117/Zenvest` |
| Gesture | Public | AI & ML | `https://github.com/Bhagat2678/Gesture` |
| RC-CAR | Public | Hardware & IoT | `https://github.com/Bhagat2678/RC-CAR` |

---

## 5. Technical Architecture & File Layout

### Dependencies
- **Production:** `react`, `react-dom`, `react-router-dom`, `gsap`, `lenis`, `three`, `@emailjs/browser`, `lucide-react`, `react-icons`
- **Dev:** `vite`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite`, `eslint`, `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`
- **Removed:** `animejs`, `framer-motion`, `@gsap/react`, `@react-three/fiber`, `@react-three/drei`

### Directory Structure
```text
portfolio/
├── index.html
├── vercel.json
├── vite.config.js
├── public/
│   ├── 404.html
│   └── Bhagat_KS_Resume.pdf
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   ├── tokens.css
    │   └── index.css
    ├── context/
    │   └── ThemeContext.jsx
    ├── data/
    │   ├── profile.js
    │   ├── projects.js
    │   └── credentials.js
    ├── components/
    │   ├── TerrainCanvas.jsx
    │   ├── Navbar.jsx
    │   ├── MagneticCursorBadge.jsx
    │   ├── ProjectArtwork.jsx
    │   └── ScrollManager.jsx
    ├── sections/
    │   ├── Hero.jsx
    │   ├── SelectedWork.jsx
    │   ├── ProjectArchive.jsx
    │   ├── AboutCapabilities.jsx
    │   ├── ResearchExperience.jsx
    │   ├── Contact.jsx
    │   └── Footer.jsx
    ├── pages/
    │   ├── HomePage.jsx
    │   ├── CaseStudyPage.jsx
    │   └── NotFoundPage.jsx
    └── test/
        ├── setup.js
        ├── projects.test.js
        ├── theme.test.jsx
        ├── archive.test.jsx
        ├── routing.test.jsx
        └── contact.test.jsx
```

---

## 6. Error Handling, Accessibility & Verification

- **WebGL / Motion Fallbacks:** `TerrainCanvas` gracefully falls back to a styled architectural grid if WebGL fails to initialize or `prefers-reduced-motion: reduce` is active; GSAP entrance animations resolve immediately under reduced motion.
- **EmailJS Configuration Guard:** Checks for `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` before submitting; if absent, surfaces a clear message with a direct `mailto:bhagatks2678@gmail.com` action.
- **Accessibility:** Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), native focus outlines (`:focus-visible`), AA contrast across both Dark and Light palettes, ARIA labels on icon buttons/accordions/theme toggle, and native cursor always visible.
- **Automated Verification (`npm test`, `npm run lint`, `npm run build`):**
  - `projects.test.js`: Verifies exact count (7 flagships + 13 archive = 20), unique slugs, no `Quadrants`, zero `#` URLs, private repos have `githubUrl === null`, all flagships contain full case-study fields.
  - `theme.test.jsx`: Verifies Dark/Light toggling updates `document.documentElement.dataset.theme` and persists to `localStorage`.
  - `archive.test.jsx`: Verifies category filtering and accordion expand/collapse with proper Public vs Private rendering.
  - `routing.test.jsx`: Verifies `/work/:slug` rendering, next-project navigation, and unknown-slug 404 fallback.
  - `contact.test.jsx`: Verifies EmailJS submission states (success, error, and missing-config fallback) and email copy button.
