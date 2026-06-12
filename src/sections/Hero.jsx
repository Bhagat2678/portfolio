import { useEffect, useRef } from 'react';
import { animate, createTimeline, stagger } from 'animejs';
import { personalInfo } from '../data/portfolio';
import { FaArrowRight, FaDownload } from 'react-icons/fa6';
import Scene from '../components/Scene';

export default function Hero() {
    const sectionRef = useRef(null);
    const nameRef = useRef(null);
    const greetingRef = useRef(null);
    const roleRef = useRef(null);
    const buttonsRef = useRef(null);
    const scrollRef = useRef(null);
    const orbsAnimated = useRef(false);

    useEffect(() => {
        const tl = createTimeline({
            defaults: {
                ease: 'outExpo',
            },
            delay: 2500,
        });

        // Greeting slides up with fade
        tl.add(greetingRef.current, {
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 700,
        });

        // Name characters cascade in with 3D rotation
        const chars = nameRef.current?.querySelectorAll('.char');
        if (chars && chars.length > 0) {
            tl.add(chars, {
                opacity: [0, 1],
                translateY: [80, 0],
                rotateX: [40, 0],
                scale: [0.5, 1],
                duration: 700,
                delay: stagger(30),
                ease: 'outBack',
            }, '-=300');
        }

        // Role text slides in
        tl.add(roleRef.current, {
            opacity: [0, 1],
            translateY: [25, 0],
            duration: 700,
        }, '-=200');

        // Buttons pop in
        const buttons = buttonsRef.current?.children;
        if (buttons && buttons.length > 0) {
            tl.add(buttons, {
                opacity: [0, 1],
                translateY: [30, 0],
                scale: [0.8, 1],
                duration: 600,
                delay: stagger(120),
                ease: 'outBack',
            }, '-=300');
        }

        // Scroll indicator fades in
        tl.add(scrollRef.current, {
            opacity: [0, 1],
            translateY: [15, 0],
            duration: 800,
        }, '-=200');

        // Animate hero orbs with a mesmerizing pulse after hero loads
        if (!orbsAnimated.current) {
            orbsAnimated.current = true;
            const orbs = sectionRef.current?.querySelectorAll('.hero-orb');
            if (orbs && orbs.length > 0) {
                animate(orbs, {
                    scale: [0.8, 1.1, 1],
                    opacity: [0, 0.35],
                    duration: 2000,
                    delay: stagger(300, { start: 2800 }),
                    ease: 'outQuad',
                });
            }
        }

        return () => tl.cancel();
    }, []);

    const fullName = `${personalInfo.firstName} ${personalInfo.lastName}`;

    return (
        <section className="hero" id="hero" ref={sectionRef}>
            {/* Background orbs */}
            <div className="hero-orb hero-orb-1" />
            <div className="hero-orb hero-orb-2" />
            <div className="hero-orb hero-orb-3" />

            <Scene />

            <div className="hero-content">
                <p className="hero-greeting" ref={greetingRef} style={{ opacity: 0, transform: 'translateY(30px)' }}>
                    👋 Hello, I'm
                </p>
                <h1 className="hero-name" ref={nameRef}>
                    {fullName.split('').map((char, i) => (
                        <span key={i} className="char" style={char === ' ' ? { width: '0.3em', display: 'inline-block' } : undefined}>
                            {char === ' ' ? '\u00A0' : char}
                        </span>
                    ))}
                </h1>
                <p className="hero-role" ref={roleRef} style={{ opacity: 0, transform: 'translateY(25px)' }}>
                    {personalInfo.tagline}
                </p>
                <div className="hero-buttons" ref={buttonsRef}>
                    <a href="#projects" className="btn-primary" style={{ opacity: 0 }} onClick={(e) => {
                        e.preventDefault();
                        document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                    }}>
                        View My Work <FaArrowRight />
                    </a>
                    <a href={personalInfo.resumeUrl} className="btn-secondary" style={{ opacity: 0 }}>
                        <FaDownload /> Download CV
                    </a>
                </div>
            </div>

            <div className="hero-scroll" ref={scrollRef} style={{ opacity: 0 }}>
                <span>Scroll</span>
                <div className="scroll-line" />
            </div>
        </section>
    );
}
