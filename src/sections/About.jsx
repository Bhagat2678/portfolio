import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { aboutData, personalInfo } from '../data/portfolio';

function AnimatedCounter({ value, suffix = '+', toFixed = 0 }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !hasAnimated.current) {
                        hasAnimated.current = true;
                        const obj = { val: 0 };
                        animate(obj, {
                            val: value,
                            duration: 2000,
                            ease: 'outExpo',
                            onUpdate: () => {
                                setCount(toFixed > 0 ? obj.val.toFixed(toFixed) : Math.floor(obj.val));
                            },
                        });
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.3 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [value]);

    return <span ref={ref}>{count}{suffix}</span>;
}

export default function About() {
    const sectionRef = useRef(null);
    const imageRef = useRef(null);
    const textRef = useRef(null);
    const statsRef = useRef(null);
    const labelRef = useRef(null);
    const titleRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        // Section label + title sweep in
                        if (labelRef.current) {
                            animate(labelRef.current, {
                                opacity: [0, 1],
                                translateX: [-30, 0],
                                duration: 600,
                                ease: 'outQuart',
                            });
                        }
                        if (titleRef.current) {
                            animate(titleRef.current, {
                                opacity: [0, 1],
                                translateY: [20, 0],
                                duration: 700,
                                delay: 100,
                                ease: 'outQuart',
                            });
                        }

                        // Image wrapper - dramatic scale + rotation entrance
                        if (imageRef.current) {
                            animate(imageRef.current, {
                                opacity: [0, 1],
                                translateX: [-80, 0],
                                scale: [0.7, 1],
                                rotate: [-5, 0],
                                duration: 1000,
                                delay: 200,
                                ease: 'outExpo',
                            });
                        }

                        // About text slides in from the right
                        if (textRef.current) {
                            animate(textRef.current, {
                                opacity: [0, 1],
                                translateX: [80, 0],
                                duration: 1000,
                                delay: 350,
                                ease: 'outExpo',
                            });
                        }

                        // Stat cards stagger in with scale bounce
                        if (statsRef.current) {
                            const statCards = statsRef.current.querySelectorAll('.stat-card');
                            if (statCards.length > 0) {
                                animate(statCards, {
                                    opacity: [0, 1],
                                    translateY: [40, 0],
                                    scale: [0.8, 1],
                                    duration: 700,
                                    delay: stagger(120, { start: 600 }),
                                    ease: 'outBack',
                                });
                            }
                        }

                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="section about" id="about" ref={sectionRef}>
            <div className="container">
                <div className="section-label" ref={labelRef} style={{ opacity: 0 }}>About Me</div>
                <h2 className="section-title" ref={titleRef} style={{ opacity: 0 }}>
                    Passionate about creating <span className="gradient-text">digital magic</span>
                </h2>
                <div className="about-grid">
                    <div className="about-image-wrapper" ref={imageRef} style={{ opacity: 0 }}>
                        <div className="about-image-ring">
                            <img
                                src={personalInfo.avatar}
                                alt={personalInfo.name}
                                className="about-image"
                            />
                        </div>
                    </div>
                    <div className="about-text" ref={textRef} style={{ opacity: 0 }}>
                        <h3>A bit about myself</h3>
                        <div className="about-bio">
                            {aboutData.bio.split('\n').map((paragraph, idx) => (
                                <p key={idx} style={{ marginBottom: '1rem' }}>{paragraph}</p>
                            ))}
                        </div>
                        <div className="about-stats" ref={statsRef}>
                            {aboutData.stats.map((stat, i) => (
                                <div key={i} className="stat-card glass-card" style={{ opacity: 0 }}>
                                    <div className="stat-value">
                                        <AnimatedCounter value={stat.value} suffix={stat.suffix ?? '+'} toFixed={stat.toFixed ?? 0} />
                                    </div>
                                    <div className="stat-label">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="section-glow" style={{ background: 'var(--accent-1)', top: '20%', right: '-15%' }} />
        </section>
    );
}
