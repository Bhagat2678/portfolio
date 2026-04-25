import { useEffect, useRef } from 'react';
import gsap from 'gsap';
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

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: 2.5 });

            tl.to(greetingRef.current, {
                opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
            });

            const chars = nameRef.current?.querySelectorAll('.char');
            if (chars) {
                tl.to(chars, {
                    opacity: 1, y: 0, rotateX: 0,
                    duration: 0.6, stagger: 0.03, ease: 'back.out(1.5)',
                }, '-=0.3');
            }

            tl.to(roleRef.current, {
                opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
            }, '-=0.2');

            tl.to(buttonsRef.current, {
                opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
            }, '-=0.3');

            tl.to(scrollRef.current, {
                opacity: 1, duration: 0.8, ease: 'power2.out',
            }, '-=0.2');
        }, sectionRef);

        return () => ctx.revert();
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
                <p className="hero-greeting" ref={greetingRef} style={{ transform: 'translateY(20px)' }}>
                    👋 Hello, I'm
                </p>
                <h1 className="hero-name" ref={nameRef}>
                    {fullName.split('').map((char, i) => (
                        <span key={i} className="char" style={char === ' ' ? { width: '0.3em', display: 'inline-block' } : undefined}>
                            {char === ' ' ? '\u00A0' : char}
                        </span>
                    ))}
                </h1>
                <p className="hero-role" ref={roleRef} style={{ transform: 'translateY(20px)' }}>
                    {personalInfo.tagline}
                </p>
                <div className="hero-buttons" ref={buttonsRef} style={{ transform: 'translateY(20px)' }}>
                    <a href="#projects" className="btn-primary" onClick={(e) => {
                        e.preventDefault();
                        document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                    }}>
                        View My Work <FaArrowRight />
                    </a>
                    <a href={personalInfo.resumeUrl} className="btn-secondary">
                        <FaDownload /> Download CV
                    </a>
                </div>
            </div>

            <div className="hero-scroll" ref={scrollRef}>
                <span>Scroll</span>
                <div className="scroll-line" />
            </div>
        </section>
    );
}
