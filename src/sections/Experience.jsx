import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experienceData } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.timeline-item', {
                scrollTrigger: {
                    trigger: '.timeline',
                    start: 'top 75%',
                },
                y: 50,
                opacity: 0,
                duration: 0.7,
                stagger: 0.2,
                ease: 'power3.out',
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section className="section experience" id="experience" ref={sectionRef}>
            <div className="container">
                <div className="section-label">Experience</div>
                <h2 className="section-title">
                    Where I've <span className="gradient-text">worked</span>
                </h2>
                <div className="timeline">
                    {experienceData.map((item) => (
                        <div key={item.id} className="timeline-item">
                            <div className="timeline-dot" />
                            <div className="timeline-card glass-card">
                                <div className="timeline-period">{item.period}</div>
                                <h3 className="timeline-role">{item.role}</h3>
                                <div className="timeline-company">{item.company}</div>
                                <p className="timeline-desc">{item.description}</p>
                                <div className="timeline-tech">
                                    {item.technologies.map((tech) => (
                                        <span key={tech} className="timeline-tech-tag">{tech}</span>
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
