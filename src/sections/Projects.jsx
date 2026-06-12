import { useState, useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData } from '../data/portfolio';
import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';

const categories = ['All', ...new Set(projectsData.map((p) => p.category))];

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState('All');
    const sectionRef = useRef(null);
    const headerAnimated = useRef(false);

    const filtered = activeFilter === 'All'
        ? projectsData
        : projectsData.filter((p) => p.category === activeFilter);

    // Animate section header on first scroll
    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !headerAnimated.current) {
                        headerAnimated.current = true;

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

                        // Filter buttons cascade in
                        const filterBtns = section.querySelectorAll('.filter-btn');
                        if (filterBtns.length > 0) {
                            animate(filterBtns, {
                                opacity: [0, 1],
                                translateY: [20, 0],
                                scale: [0.85, 1],
                                duration: 500,
                                delay: stagger(80, { start: 250 }),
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

    return (
        <section className="section projects" id="projects" ref={sectionRef}>
            <div className="container">
                <div className="section-label" style={{ opacity: 0 }}>Projects</div>
                <h2 className="section-title" style={{ opacity: 0 }}>
                    Featured <span className="gradient-text">work</span>
                </h2>
                <div className="projects-filters">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`filter-btn${activeFilter === cat ? ' active' : ''}`}
                            onClick={() => setActiveFilter(cat)}
                            style={{ opacity: 0 }}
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
                                initial={{ opacity: 0, scale: 0.85, y: 40 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.85, y: -20 }}
                                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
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
