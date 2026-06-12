import { useEffect, useRef } from 'react';
import { animate } from 'animejs';

export default function CustomCursor() {
    const dotRef = useRef(null);
    const ringRef = useRef(null);

    useEffect(() => {
        const dot = dotRef.current;
        const ring = ringRef.current;
        if (!dot || !ring) return;

        const moveCursor = (e) => {
            animate(dot, {
                translateX: e.clientX - 4,
                translateY: e.clientY - 4,
                duration: 80,
                ease: 'outQuad',
            });
            animate(ring, {
                translateX: e.clientX - 20,
                translateY: e.clientY - 20,
                duration: 200,
                ease: 'outQuad',
            });
        };

        const handleHoverEnter = () => ring.classList.add('hover');
        const handleHoverLeave = () => ring.classList.remove('hover');

        window.addEventListener('mousemove', moveCursor);

        const interactiveEls = document.querySelectorAll('a, button, .project-card, .skill-card, .nav-link, .social-link');
        interactiveEls.forEach((el) => {
            el.addEventListener('mouseenter', handleHoverEnter);
            el.addEventListener('mouseleave', handleHoverLeave);
        });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            interactiveEls.forEach((el) => {
                el.removeEventListener('mouseenter', handleHoverEnter);
                el.removeEventListener('mouseleave', handleHoverLeave);
            });
        };
    }, []);

    // Re-bind on DOM changes
    useEffect(() => {
        const ring = ringRef.current;
        if (!ring) return;

        const observer = new MutationObserver(() => {
            const interactiveEls = document.querySelectorAll('a, button, .project-card, .skill-card, .nav-link, .social-link');
            interactiveEls.forEach((el) => {
                el.addEventListener('mouseenter', () => ring.classList.add('hover'));
                el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
            });
        });

        observer.observe(document.body, { childList: true, subtree: true });
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <div className="cursor-dot" ref={dotRef} />
            <div className="cursor-ring" ref={ringRef} />
        </>
    );
}
