import project1Img from '../assets/project1.png';
import project2Img from '../assets/project2.png';
import project3Img from '../assets/project3.png';
import project4Img from '../assets/project4.png';

// ============================================
// PORTFOLIO DATA — Synced with Bhagat_KS_Resume.pdf
// ============================================

export const personalInfo = {
    name: "Bhagat K S",
    firstName: "Bhagat",
    lastName: "K S",
    roles: ["AI/ML Engineer", "Full-Stack Developer", "Computer Vision Engineer"],
    tagline: "I build intelligent systems that merge cutting-edge AI, computer vision, and robust full-stack engineering.",
    email: "bhagatks2678@gmail.com",
    phone: "+91 98806 03233",
    location: "Bengaluru, Karnataka",
    avatar: "https://github.com/Bhagat2678.png",
    resumeUrl: "/Bhagat_KS_Resume.pdf",
};

export const socialLinks = [
    { name: "GitHub", url: "https://github.com/Bhagat2678", icon: "FaGithub" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/bhagat-k-s-3a569032b/", icon: "FaLinkedinIn" },
    { name: "Research", url: "https://www.semanticscholar.org/author/Bhagat-K-S/2408268696", icon: "FaBook" },
];

export const aboutData = {
    bio: `I'm a Computer Science Engineering student at Dayananda Sagar Academy of Technology and Management, specializing in AI/ML, Computer Vision, and Full-Stack Development. With a CGPA of 8.54, I build intelligent systems that bridge the gap between cutting-edge research and real-world applications.

My work spans custom-trained deep learning models (YOLOv8, CNNs, ArcFace embeddings), scalable backend architectures (FastAPI, Django, Node.js), and modern frontend experiences (React, TypeScript, Vite). I'm passionate about deploying AI solutions that solve tangible problems — from coffee bean quality grading to AI-powered legal dispute platforms.

I've also published two research papers (IEEE CSITSS and AIJFR) and actively contribute to the tech community through Makerspace DSATM, where I organized a national-level hardware makeathon with 120+ participants.`,
    stats: [
        { label: "Projects Completed", value: 5, suffix: "+" },
        { label: "Papers Published", value: 2, suffix: "" },
        { label: "CGPA", value: 8.54, suffix: "", toFixed: 2 },
    ],
};

export const skillsData = [
    {
        category: "AI & ML",
        items: [
            { name: "Python", icon: "FaPython", level: 95 },
            { name: "PyTorch", icon: "SiPytorch", level: 88 },
            { name: "OpenCV", icon: "SiOpencv", level: 92 },
            { name: "YOLOv8", icon: "FaCamera", level: 87 },
            { name: "CNNs", icon: "FaBrain", level: 88 },
            { name: "GPT-4o / LLMs", icon: "FaRobot", level: 82 },
        ],
    },
    {
        category: "Backend",
        items: [
            { name: "FastAPI", icon: "SiFastapi", level: 85 },
            { name: "Django", icon: "SiDjango", level: 83 },
            { name: "Node.js", icon: "FaNodeJs", level: 82 },
            { name: "Flask", icon: "SiFlask", level: 85 },
            { name: "PostgreSQL", icon: "SiPostgresql", level: 84 },
            { name: "Redis", icon: "SiRedis", level: 78 },
        ],
    },
    {
        category: "Frontend",
        items: [
            { name: "React", icon: "FaReact", level: 90 },
            { name: "TypeScript", icon: "SiTypescript", level: 83 },
            { name: "Tailwind CSS", icon: "SiTailwindcss", level: 88 },
            { name: "Vite", icon: "SiVite", level: 85 },
            { name: "JavaScript", icon: "SiJavascript", level: 90 },
            { name: "Zustand", icon: "FaNetworkWired", level: 78 },
        ],
    },
    {
        category: "DevOps & Tools",
        items: [
            { name: "Docker", icon: "FaDocker", level: 80 },
            { name: "Git", icon: "FaGitAlt", level: 95 },
            { name: "GitHub Actions", icon: "FaGithub", level: 78 },
            { name: "AWS S3", icon: "FaAws", level: 75 },
            { name: "Linux", icon: "FaLinux", level: 82 },
            { name: "Java", icon: "FaJava", level: 88 },
        ],
    },
];

export const projectsData = [
    {
        id: 1,
        title: "Coffee Bean Detection & Analysis",
        description: "AI-powered coffee bean quality analysis system trained on 6,000+ images achieving ~80% detection accuracy. Features defect detection, grading, density estimation, color analysis, and ArcFace embeddings for front/back bean matching across captures.",
        image: project1Img,
        tags: ["YOLOv8", "PyTorch", "ResNet-18", "ArcFace", "OpenCV", "Flask", "SQLite"],
        category: "AI/ML",
        liveUrl: "#",
        githubUrl: "https://github.com/Bhagat2678/coffee-bean",
        status: "Ongoing",
    },
    {
        id: 2,
        title: "AgentCraft — AI SaaS Platform",
        description: "AI SaaS platform for customer support chatbot deployment. Includes database schema design, FastAPI backend, React frontend with Zustand & React Query, Docker dev environment, and MVP features: auth, chatbot config, and knowledge ingestion.",
        image: project2Img,
        tags: ["FastAPI", "React", "TypeScript", "PostgreSQL", "pgvector", "Redis", "Docker"],
        category: "Full-Stack",
        liveUrl: "#",
        githubUrl: "https://github.com/Bhagat2678",
        status: "In Development",
    },
    {
        id: 3,
        title: "EvidenceChain (Mike-Ross)",
        description: "AI legal dispute preparation platform with dispute classification, OCR document processing, timeline construction, PDF generation, and ChromaDB-powered RAG workflows over a knowledge base of 15+ Indian laws.",
        image: project3Img,
        tags: ["React 19", "Django", "GPT-4o", "ChromaDB", "Celery", "AWS S3", "PostgreSQL"],
        category: "Full-Stack",
        liveUrl: "#",
        githubUrl: "https://github.com/Bhagat2678",
    },
    {
        id: 4,
        title: "Toll Evasion Detection System",
        description: "Comprehensive toll management system supporting vehicle tracking, toll calculation, auth, and transaction management. Integrated OpenCV-based vehicle capture with MVC architecture in Java 21 and JavaFX.",
        image: project4Img,
        tags: ["Java 21", "JavaFX", "PostgreSQL", "OpenCV", "Maven", "MVC"],
        category: "AI/ML",
        liveUrl: "https://www.semanticscholar.org/author/Bhagat-K-S/2408268696",
        githubUrl: "https://github.com/Bhagat2678",
    },
    {
        id: 5,
        title: "Zenvest — Personal Finance Manager",
        description: "Full-stack personal finance management system with transaction tracking, budgets, financial goals, wallets, and recurring payments. JWT-based auth with bcrypt, normalized MySQL schemas, and structured routing.",
        image: project1Img,
        tags: ["Node.js", "Express.js", "MySQL", "JWT", "bcrypt", "HTML/CSS"],
        category: "Full-Stack",
        liveUrl: "#",
        githubUrl: "https://github.com/Bhagat2678",
    },
];

export const experienceData = [
    {
        id: 1,
        role: "Event Coordinator & Creative Designer",
        company: "Maker Space DSATM",
        period: "Mar 2025 — Present",
        description: "Core organizing committee member for 'The Edge of Intelligence,' a national-level hardware makeathon with 30 teams and 120+ participants. Handled scheduling, logistics, on-ground operations, and designed all event branding and promotional assets.",
        technologies: ["Event Management", "Design", "Branding", "Logistics", "Leadership"],
    },
    {
        id: 2,
        role: "Bachelor of Engineering — Computer Science & Engineering",
        company: "Dayananda Sagar Academy of Technology and Management",
        period: "2024 — 2028",
        description: "Currently pursuing BE in CSE with a CGPA of 8.54 / 10. Strong focus on AI/ML, computer vision, full-stack development, and intelligent systems. Published two research papers (IEEE CSITSS 2025 and AIJFR 2025).",
        technologies: ["Python", "Java", "DSA", "DBMS", "Operating Systems", "Computer Networks", "ML"],
    },
];

export const publicationsData = [
    {
        id: 1,
        title: "Real-Time Maternal and Fetal Monitoring Using a Low-Cost fECG-Based System",
        venue: "9th International Conference on Computational System and Information Technology for Sustainable Solutions (CSITSS), IEEE, 2025",
        description: "Proposed a low-cost perinatal monitoring system using fECG sensors and signal processing for real-time maternal and fetal health monitoring.",
        url: "https://www.semanticscholar.org/author/Bhagat-K-S/2408268696",
    },
    {
        id: 2,
        title: "A Study On Indian Toll Management",
        venue: "Advanced International Journal for Research (AIJFR), E-ISSN: 3048-7641, 2025",
        description: "Surveyed toll plaza systems covering capacity and LOS modeling, RFID/GPS tracking, AI/ML traffic prediction, and smart traffic management approaches.",
        url: "https://www.semanticscholar.org/author/Bhagat-K-S/2408268696",
    },
];
