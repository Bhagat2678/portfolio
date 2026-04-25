import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aboutData, personalInfo } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

function AnimatedCounter({ value, suffix = '+' }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
        const trigger = ScrollTrigger.create({
            trigger: ref.current,
            start: 'top 80%',
            onEnter: () => {
                gsap.to({ val: 0 }, {
                    val: value,
                    duration: 2,
                    ease: 'power2.out',
                    onUpdate: function () {
                        setCount(Math.floor(this.targets()[0].val));
                    },
                });
            },
            once: true,
        });
        return () => trigger.kill();
    }, [value]);

    return <span ref={ref}>{count}{suffix}</span>;
}

export default function About() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.about-image-wrapper', {
                scrollTrigger: { trigger: '.about-grid', start: 'top 75%' },
                x: -60, opacity: 0, duration: 1, ease: 'power3.out',
            });
            gsap.from('.about-text', {
                scrollTrigger: { trigger: '.about-grid', start: 'top 75%' },
                x: 60, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.2,
            });
            gsap.from('.stat-card', {
                scrollTrigger: { trigger: '.about-stats', start: 'top 85%' },
                y: 30, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out',
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section className="section about" id="about" ref={sectionRef}>
            <div className="container">
                <div className="section-label">About Me</div>
                <h2 className="section-title">
                    Passionate about creating <span className="gradient-text">digital magic</span>
                </h2>
                <div className="about-grid">
                    <div className="about-image-wrapper">
                        <div className="about-image-ring">
                            <img
                                src={personalInfo.avatar}
                                alt={personalInfo.name}
                                className="about-image"
                            />
                        </div>
                    </div>
                    <div className="about-text">
                        <h3>A bit about myself</h3>
                        <div className="about-bio">
                            {aboutData.bio.split('\n').map((paragraph, idx) => (
                                <p key={idx} style={{ marginBottom: '1rem' }}>{paragraph}</p>
                            ))}
                        </div>
                        <div className="about-stats">
                            {aboutData.stats.map((stat, i) => (
                                <div key={i} className="stat-card glass-card">
                                    <div className="stat-value">
                                        <AnimatedCounter value={stat.value} />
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
