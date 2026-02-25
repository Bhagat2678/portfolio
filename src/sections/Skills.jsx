import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skillsData } from '../data/portfolio';
import {
    FaReact, FaNodeJs, FaPython, FaFigma, FaGitAlt,
    FaHtml5, FaCss3Alt, FaJava, FaC,
} from 'react-icons/fa6';
import {
    SiNextdotjs, SiTypescript, SiTailwindcss, SiThreedotjs, SiFramer,
    SiPostgresql, SiMongodb, SiCplusplus, SiVercel, SiCodesandbox,
    SiArduino, SiBlender,
} from 'react-icons/si';

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
    FaReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiThreedotjs, SiFramer,
    FaHtml5, FaCss3Alt,
    FaNodeJs, FaPython, SiPostgresql, SiMongodb, SiCplusplus, FaJava, FaC,
    FaFigma, FaGitAlt, SiArduino, SiVercel, SiCodesandbox, SiBlender,
};

export default function Skills() {
    const [activeCategory, setActiveCategory] = useState(skillsData[0].category);
    const sectionRef = useRef(null);
    const gridRef = useRef(null);

    const activeSkills = skillsData.find((c) => c.category === activeCategory)?.items || [];

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.skill-tab', {
                scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
                y: 20, opacity: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out',
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        if (!gridRef.current) return;
        const cards = gridRef.current.querySelectorAll('.skill-card');
        gsap.fromTo(cards,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out' }
        );
        // Animate skill bars
        const bars = gridRef.current.querySelectorAll('.skill-level-fill');
        bars.forEach((bar) => {
            const width = bar.getAttribute('data-level');
            gsap.fromTo(bar, { width: '0%' }, { width: `${width}%`, duration: 1.2, ease: 'power2.out', delay: 0.3 });
        });
    }, [activeCategory]);

    return (
        <section className="section skills" id="skills" ref={sectionRef}>
            <div className="container">
                <div className="section-label">Skills</div>
                <h2 className="section-title">
                    Technologies I <span className="gradient-text">work with</span>
                </h2>
                <div className="skills-categories">
                    {skillsData.map((cat) => (
                        <button
                            key={cat.category}
                            className={`skill-tab${activeCategory === cat.category ? ' active' : ''}`}
                            onClick={() => setActiveCategory(cat.category)}
                        >
                            {cat.category}
                        </button>
                    ))}
                </div>
                <div className="skills-grid" ref={gridRef}>
                    {activeSkills.map((skill, i) => {
                        const Icon = iconMap[skill.icon];
                        return (
                            <div key={`${activeCategory}-${skill.name}`} className="skill-card glass-card">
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
