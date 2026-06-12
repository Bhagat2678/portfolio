import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { experienceData } from '../data/portfolio';

export default function Experience() {
    const sectionRef = useRef(null);
    const headerAnimated = useRef(false);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !headerAnimated.current) {
                        headerAnimated.current = true;

                        // Section label + title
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

                        // Timeline line draws in (scale from top)
                        const timelineLine = section.querySelector('.timeline');
                        if (timelineLine) {
                            const beforePseudo = timelineLine;
                            animate(beforePseudo, {
                                opacity: [0, 1],
                                duration: 800,
                                delay: 200,
                                ease: 'outQuart',
                            });
                        }

                        // Timeline dots pulse in
                        const dots = section.querySelectorAll('.timeline-dot');
                        if (dots.length > 0) {
                            animate(dots, {
                                scale: [0, 1.3, 1],
                                opacity: [0, 1],
                                duration: 600,
                                delay: stagger(250, { start: 400 }),
                                ease: 'outBack',
                            });
                        }

                        // Timeline cards slide in from alternating sides
                        const items = section.querySelectorAll('.timeline-item');
                        items.forEach((item, i) => {
                            const card = item.querySelector('.timeline-card');
                            if (card) {
                                const fromX = i % 2 === 0 ? -60 : 60;
                                animate(card, {
                                    opacity: [0, 1],
                                    translateX: [fromX, 0],
                                    translateY: [30, 0],
                                    scale: [0.9, 1],
                                    duration: 800,
                                    delay: 500 + i * 200,
                                    ease: 'outExpo',
                                });
                            }
                        });

                        // Tech tags cascade in
                        const techTags = section.querySelectorAll('.timeline-tech-tag');
                        if (techTags.length > 0) {
                            animate(techTags, {
                                opacity: [0, 1],
                                scale: [0.5, 1],
                                duration: 400,
                                delay: stagger(30, { start: 900 }),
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
        <section className="section experience" id="experience" ref={sectionRef}>
            <div className="container">
                <div className="section-label" style={{ opacity: 0 }}>Experience</div>
                <h2 className="section-title" style={{ opacity: 0 }}>
                    Where I've <span className="gradient-text">worked</span>
                </h2>
                <div className="timeline" style={{ opacity: 0 }}>
                    {experienceData.map((item) => (
                        <div key={item.id} className="timeline-item">
                            <div className="timeline-dot" style={{ opacity: 0 }} />
                            <div className="timeline-card glass-card" style={{ opacity: 0 }}>
                                <div className="timeline-period">{item.period}</div>
                                <h3 className="timeline-role">{item.role}</h3>
                                <div className="timeline-company">{item.company}</div>
                                <p className="timeline-desc">{item.description}</p>
                                <div className="timeline-tech">
                                    {item.technologies.map((tech) => (
                                        <span key={tech} className="timeline-tech-tag" style={{ opacity: 0 }}>{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
