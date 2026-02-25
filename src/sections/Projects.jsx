import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData } from '../data/portfolio';
import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';

gsap.registerPlugin(ScrollTrigger);

const categories = ['All', ...new Set(projectsData.map((p) => p.category))];

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState('All');
    const sectionRef = useRef(null);

    const filtered = activeFilter === 'All'
        ? projectsData
        : projectsData.filter((p) => p.category === activeFilter);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.filter-btn', {
                scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
                y: 20, opacity: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out',
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section className="section projects" id="projects" ref={sectionRef}>
            <div className="container">
                <div className="section-label">Projects</div>
                <h2 className="section-title">
                    Featured <span className="gradient-text">work</span>
                </h2>
                <div className="projects-filters">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`filter-btn${activeFilter === cat ? ' active' : ''}`}
                            onClick={() => setActiveFilter(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
                <motion.div className="projects-grid" layout>
                    <AnimatePresence mode="popLayout">
                        {filtered.map((project) => (
                            <motion.div
                                key={project.id}
                                className="project-card glass-card"
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                            >
                                <div className="project-image-wrapper">
                                    <img src={project.image} alt={project.title} className="project-image" loading="lazy" />
                                    <div className="project-overlay">
                                        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="project-overlay-btn" aria-label="Live demo">
                                            <FaArrowUpRightFromSquare />
                                        </a>
                                        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="project-overlay-btn" aria-label="GitHub">
                                            <FaGithub />
                                        </a>
                                    </div>
                                </div>
                                <div className="project-info">
                                    <h3 className="project-title">{project.title}</h3>
                                    <p className="project-description">{project.description}</p>
                                    <div className="project-tags">
                                        {project.tags.map((tag) => (
                                            <span key={tag} className="project-tag">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
            <div className="section-glow" style={{ background: 'var(--accent-1)', top: '30%', right: '-10%' }} />
        </section>
    );
}
