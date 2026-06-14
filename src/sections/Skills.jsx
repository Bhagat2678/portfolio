import { useState, useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { skillsData } from '../data/portfolio';
import {
    FaReact, FaPython, FaGitAlt, FaJava,
    FaBrain, FaCamera, FaNetworkWired, FaRobot,
    FaDocker, FaNodeJs, FaAws, FaLinux, FaGithub
} from 'react-icons/fa6';
import {
    SiTailwindcss, SiPostgresql, SiOpencv, SiFlask,
    SiPytorch, SiFastapi, SiDjango, SiTypescript, SiVite, SiRedis, SiJavascript
} from 'react-icons/si';

const iconMap = {
    FaReact, SiTailwindcss, FaPython, SiPostgresql, FaJava,
    FaGitAlt, SiOpencv, SiFlask, FaBrain, FaCamera, FaNetworkWired, FaRobot,
    FaDocker, FaNodeJs, FaAws, FaLinux, FaGithub,
    SiPytorch, SiFastapi, SiDjango, SiTypescript, SiVite, SiRedis, SiJavascript
};

export default function Skills() {
    const [activeCategory, setActiveCategory] = useState(skillsData[0].category);
    const sectionRef = useRef(null);
    const gridRef = useRef(null);
    const headerAnimated = useRef(false);

    const activeSkills = skillsData.find((c) => c.category === activeCategory)?.items || [];

    // Animate section header on first scroll into view
    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !headerAnimated.current) {
                        headerAnimated.current = true;

                        // Labels and title
                        const label = section.querySelector('.section-label');
                        const title = section.querySelector('.section-title');
                        if (label) {
                            animate(label, {
                                opacity: [0, 1],
                                translateX: [-30, 0],
                                duration: 600,
                                ease: 'outQuart',
                            });
                        }
                        if (title) {
                            animate(title, {
                                opacity: [0, 1],
                                translateY: [20, 0],
                                duration: 700,
                                delay: 100,
                                ease: 'outQuart',
                            });
                        }

                        // Skill tabs cascade in
                        const tabs = section.querySelectorAll('.skill-tab');
                        if (tabs.length > 0) {
                            animate(tabs, {
                                opacity: [0, 1],
                                translateY: [20, 0],
                                scale: [0.85, 1],
                                duration: 500,
                                delay: stagger(80, { start: 200 }),
                                ease: 'outBack',
                            });
                        }

                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    // Animate skill cards on category change
    useEffect(() => {
        if (!gridRef.current) return;
        const cards = gridRef.current.querySelectorAll('.skill-card');
        if (cards.length === 0) return;

        // Cards fly in with staggered elastic entrance
        animate(cards, {
            opacity: [0, 1],
            translateY: [40, 0],
            scale: [0.75, 1],
            rotate: [(el, i) => (i % 2 === 0 ? -5 : 5), 0],
            duration: 600,
            delay: stagger(60),
            ease: 'outBack',
        });

        // Animate skill level bars
        const bars = gridRef.current.querySelectorAll('.skill-level-fill');
        bars.forEach((bar) => {
            const width = bar.getAttribute('data-level');
            animate(bar, {
                width: { from: '0%', to: `${width}%` },
                duration: 1200,
                delay: 400,
                ease: 'outExpo',
            });
        });
    }, [activeCategory]);

    return (
        <section className="section skills" id="skills" ref={sectionRef}>
            <div className="container">
                <div className="section-label" style={{ opacity: 0 }}>Skills</div>
                <h2 className="section-title" style={{ opacity: 0 }}>
                    Technologies I <span className="gradient-text">work with</span>
                </h2>
                <div className="skills-categories">
                    {skillsData.map((cat) => (
                        <button
                            key={cat.category}
                            className={`skill-tab${activeCategory === cat.category ? ' active' : ''}`}
                            onClick={() => setActiveCategory(cat.category)}
                            style={{ opacity: 0 }}
                        >
                            {cat.category}
                        </button>
                    ))}
                </div>
                <div className="skills-grid" ref={gridRef}>
                    {activeSkills.map((skill) => {
                        const Icon = iconMap[skill.icon];
                        return (
                            <div key={`${activeCategory}-${skill.name}`} className="skill-card glass-card" style={{ opacity: 0 }}>
                                <div className="skill-icon">{Icon ? <Icon /> : null}</div>
                                <div className="skill-name">{skill.name}</div>
                                <div className="skill-level">
                                    <div className="skill-level-fill" data-level={skill.level} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            <div className="section-glow" style={{ background: 'var(--accent-2)', bottom: '10%', left: '-10%' }} />
        </section>
    );
}
