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
      'Built with Next.js, SQLite (better-sqlite3), and Drizzle ORM for reliable low-latency event hosting.',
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
