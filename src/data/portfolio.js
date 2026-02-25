// ============================================
// PORTFOLIO DATA — Edit this file to personalize your site
// ============================================

export const personalInfo = {
    name: "Bhagat K S",
    firstName: "Bhagat",
    lastName: "K S",
    roles: ["Full-Stack Developer", "UI/UX Designer", "Creative Coder"],
    tagline: "I craft digital experiences that blend stunning design with robust engineering.",
    email: "bhagatks2678@gmail.com",
    location: "Bengaluru, KA",
    avatar: "https://media.licdn.com/dms/image/v2/D4E03AQF-bxru4EqxaA/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1727367421027?e=1773878400&v=beta&t=VW0T41ivcwKVTas_KCEFpWGVS_DfnhLlLzkUXwKSCnQ",
    resumeUrl: "#",
};

export const socialLinks = [
    { name: "GitHub", url: "https://github.com/Bhagat2678", icon: "FaGithub" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/bhagat-k-s-3a569032b", icon: "FaLinkedinIn" },
];

export const aboutData = {
    bio: `I'm a Developer with 5+ years of experience 
building beautiful, performant web applications. I specialize in crafting 
pixel-perfect frontends and designing scalable backend architectures. 
When I'm not coding, you'll find me exploring generative art, contributing 
to open-source, or hiking coastal trails.`,
    stats: [
        { label: "Years Experience", value: 0 },
        { label: "Projects Completed", value: 5 },
        { label: "Papers Published", value: 2 },
        { label: "Hackathons", value: 1 },
    ],
};

export const skillsData = [
    {
        category: "Frontend", items: [
            { name: "React", icon: "FaReact", level: 95 },
            { name: "Next.js", icon: "SiNextdotjs", level: 90 },
            { name: "TypeScript", icon: "SiTypescript", level: 88 },
            { name: "Tailwind CSS", icon: "SiTailwindcss", level: 92 },
            { name: "Three.js", icon: "SiThreedotjs", level: 78 },
            { name: "Framer Motion", icon: "SiFramer", level: 85 },
            { name: "Html", icon: "FaHtml5", level: 98 },
            { name: "Css", icon: "FaCss3Alt", level: 98 },
        ]
    },
    {
        category: "Backend", items: [
            { name: "Node.js", icon: "FaNodeJs", level: 90 },
            { name: "Python", icon: "FaPython", level: 85 },
            { name: "PostgreSQL", icon: "SiPostgresql", level: 82 },
            { name: "MongoDB", icon: "SiMongodb", level: 80 },
            { name: "C++", icon: "SiCplusplus", level: 95 },
            { name: "Java", icon: "FaJava", level: 88 },
            { name: "C", icon: "FaC", level: 92 },
        ]
    },
    {
        category: "Tools & Design", items: [
            { name: "Figma", icon: "FaFigma", level: 88 },
            { name: "Git", icon: "FaGitAlt", level: 92 },
            { name: "Arduino", icon: "SiArduino", level: 75 },
            { name: "Vercel", icon: "SiVercel", level: 90 },
            { name: "VS Code", icon: "SiCodesandbox", level: 95 },
            { name: "Blender", icon: "SiBlender", level: 70 },
        ]
    },
];

export const projectsData = [
    {
        id: 1,
        title: "Real-Time Maternal and Fetal Monitoring Using a Porta-Wear Based fECG System with Remote Alert Integration",
        description: "A comprehensive fetal monitoring system that automates toll collection and vehicle tracking using RFID technology and computer vision.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
        tags: ["Embeded C", "Arduino", "ECG", "Bluetooth", "IoT", "Electrodes", ""],
        category: "IoT",
        liveUrl: "#",
        githubUrl: "#",
    },
    {
        id: 2,
        title: "Road-Eye Intelligent Toll Management System",
        description: "A comprehensive toll management system that automates toll collection and vehicle tracking using RFID technology and computer vision.",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop",
        tags: ["JavaFX", "SpringBoot", "RFID", "PostgreSQL", "OpenCV", "Camera detection", "Vehicle detection", "Number plate detection", "Fraud detection"],
        category: "AI/ML",
        liveUrl: "#",
        githubUrl: "#",
    },
    {
        id: 3,
        title: "Coffee Bean Detection using CNN",
        description: "A CNN model that detects coffee beans and classifies them based on their quality.",
        image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=500&fit=crop",
        tags: ["CNN", "Python"],
        category: "AI/ML",
        liveUrl: "#",
        githubUrl: "#",
    },
    {
        id: 4,
        title: "Personal website",
        description: "A personal website to showcase my skills, projects, and achievements.",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop",
        tags: ["React", "Tailwind CSS", "Framer Motion"],
        category: "Web",
        liveUrl: "https://bhagat-ks.vercel.app/",
        githubUrl: "https://github.com/bhagat-ks/bhagat-ks",
    },
];

export const experienceData = [
    {
        id: 1,
        role: "Student",
        company: "Dayananda Sagar Academy of Technology and Management",
        period: "2024 — 2028",
        description: "Currently pursuing a Bachelor of Engineering in Computer Science and Engineering with a strong focus on software development, artificial intelligence, and emerging technologies.",
        technologies: ["C", "C++", "Java", "Python", "DSA", "DBMS", "OS", "CN"],
    },
];
