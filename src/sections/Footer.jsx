import { useEffect, useRef } from 'react';
import { animate } from 'animejs';
import { personalInfo } from '../data/portfolio';
import { FaArrowUp } from 'react-icons/fa6';

export default function Footer() {
    const year = new Date().getFullYear();
    const footerRef = useRef(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        const footer = footerRef.current;
        if (!footer) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !hasAnimated.current) {
                        hasAnimated.current = true;

                        animate(footer, {
                            opacity: [0, 1],
                            translateY: [20, 0],
                            duration: 800,
                            ease: 'outQuart',
                        });

                        // Back to top button pops in
                        const btn = footer.querySelector('.back-to-top');
                        if (btn) {
                            animate(btn, {
                                opacity: [0, 1],
                                scale: [0, 1],
                                rotate: [90, 0],
                                duration: 600,
                                delay: 300,
                                ease: 'outBack',
                            });
                        }

                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.3 }
        );

        observer.observe(footer);
        return () => observer.disconnect();
    }, []);

    return (
        <footer className="footer" ref={footerRef} style={{ opacity: 0 }}>
            <p className="footer-text">
                © {year} <span>{personalInfo.name}</span>. Crafted with passion.
            </p>
            <button
                className="back-to-top"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Back to top"
                style={{ opacity: 0 }}
            >
                <FaArrowUp />
            </button>
        </footer>
    );
}
