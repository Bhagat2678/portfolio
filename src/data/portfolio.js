import project1Img from '../assets/project1.png';
import project2Img from '../assets/project2.png';
import project3Img from '../assets/project3.png';
import project4Img from '../assets/project4.png';

// ============================================
// PORTFOLIO DATA — Edit this file to personalize your site
// ============================================

export const personalInfo = {
    name: "Bhagat K S",
    firstName: "Bhagat",
    lastName: "K S",
    roles: ["Software Engineer", "AI/ML Enthusiast", "Full-Stack Developer"],
    tagline: "I craft digital experiences that blend stunning design with robust engineering and AI.",
    email: "bhagatks2678@gmail.com",
    location: "Bengaluru, KA",
    avatar: "https://github.com/Bhagat2678.png",
    resumeUrl: "#",
};

export const socialLinks = [
    { name: "GitHub", url: "https://github.com/Bhagat2678", icon: "FaGithub" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/bhagat-k-s-3a569032b/", icon: "FaLinkedinIn" },
    { name: "Research", url: "https://www.semanticscholar.org/author/Bhagat-K-S/2408268696", icon: "FaBook" }
];

export const aboutData = {
    bio: `I am a Computer Science Engineering student with a strong interest in Robotics, IoT, and Artificial Intelligence. I enjoy building intelligent systems by combining programming, machine learning, and real-world hardware integration. My areas of focus include AI, Machine Learning, and Convolutional Neural Networks (CNNs), where I explore applications such as computer vision and automation.

I have hands-on experience working with tools and technologies like Python, OpenCV, and embedded systems, and I am continuously learning to enhance my problem-solving and development skills. I am passionate about creating innovative solutions that bridge the gap between software and hardware, and I am always open to collaboration, learning, and new opportunities in the field of intelligent systems.`,
    stats: [
        { label: "Projects Completed", value: 4 },
        { label: "Papers Published", value: 2 },
    ],
};

export const skillsData = [
    {
        category: "AI & Machine Learning", items: [
            { name: "Python", icon: "FaPython", level: 95 },
            { name: "OpenCV", icon: "SiOpencv", level: 90 },
            { name: "CNNs", icon: "FaBrain", level: 88 },
            { name: "YOLO", icon: "FaCamera", level: 85 },
            { name: "Flask", icon: "SiFlask", level: 82 },
            { name: "Data Processing", icon: "FaNetworkWired", level: 88 },
        ]
    },
    {
        category: "Hardware & IoT", items: [
            { name: "Arduino", icon: "SiArduino", level: 92 },
            { name: "Embedded C", icon: "FaMicrochip", level: 90 },
            { name: "C++", icon: "SiCplusplus", level: 88 },
            { name: "C", icon: "FaC", level: 90 },
            { name: "Sensors/RFID", icon: "FaRobot", level: 85 },
        ]
    },
    {
        category: "Software Eng", items: [
            { name: "Java", icon: "FaJava", level: 90 },
            { name: "Spring Boot", icon: "SiSpringboot", level: 85 },
            { name: "PostgreSQL", icon: "SiPostgresql", level: 82 },
            { name: "React", icon: "FaReact", level: 85 },
            { name: "Tailwind CSS", icon: "SiTailwindcss", level: 88 },
        ]
    },
    {
        category: "Tools & Design", items: [
            { name: "Git", icon: "FaGitAlt", level: 95 },
            { name: "Figma", icon: "FaFigma", level: 88 },
            { name: "VS Code", icon: "SiCodesandbox", level: 95 },
            { name: "Vercel", icon: "SiVercel", level: 90 },
        ]
    },
];

export const projectsData = [
    {
        id: 1,
        title: "Real-Time Maternal and Fetal Monitoring fECG System",
        description: "A comprehensive fetal monitoring system that captures fECG data using a porta-wear based system with remote alert integration.",
        image: project1Img,
        tags: ["Embedded C", "Arduino", "ECG", "Bluetooth", "IoT", "Healthcare"],
        category: "IoT",
        liveUrl: "https://www.semanticscholar.org/author/Bhagat-K-S/2408268696",
        githubUrl: "https://github.com/Bhagat2678",
    },
    {
        id: 2,
        title: "Road-Eye Intelligent Toll Management System",
        description: "A comprehensive toll management system that automates toll collection and vehicle tracking using RFID technology and computer vision.",
        image: project2Img,
        tags: ["JavaFX", "SpringBoot", "RFID", "PostgreSQL", "OpenCV", "Vehicle detection"],
        category: "AI/ML",
        liveUrl: "https://www.semanticscholar.org/author/Bhagat-K-S/2408268696",
        githubUrl: "https://github.com/Bhagat2678",
    },
    {
        id: 3,
        title: "Coffee Bean Detection using CNN",
        description: "A CNN model and Flask web application that detects coffee beans and classifies them based on their quality and grade.",
        image: project3Img,
        tags: ["CNN", "Python", "Flask", "YOLO", "Computer Vision"],
        category: "AI/ML",
        liveUrl: "#",
        githubUrl: "https://github.com/Bhagat2678/coffee-bean",
    },
    {
        id: 4,
        title: "Servo Face Tracking Implementation",
        description: "A Python program utilizing computer vision to detect faces and control a servo motor to align the camera in real-time.",
        image: project4Img,
        tags: ["Python", "OpenCV", "Servo Motor", "Arduino", "Face Tracking"],
        category: "AI/ML",
        liveUrl: "#",
        githubUrl: "https://github.com/Bhagat2678/servo-face-tracking",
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
    {
        id: 2,
        role: "Core Member & Design Team",
        company: "Makerspace DSATM",
        period: "Present",
        description: "Actively involved as a core member and part of the design team at Makerspace DSATM, contributing to innovative projects, collaborative initiatives, and creative designs.",
        technologies: ["Design", "Prototyping", "Teamwork", "Innovation"],
    },
];
