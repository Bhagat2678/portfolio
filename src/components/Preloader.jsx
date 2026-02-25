import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
    const preloaderRef = useRef(null);
    const nameRef = useRef(null);
    const barRef = useRef(null);
    const [show, setShow] = useState(true);

    useEffect(() => {
        const tl = gsap.timeline({
            onComplete: () => {
                gsap.to(preloaderRef.current, {
                    yPercent: -100,
                    duration: 0.8,
                    ease: 'power3.inOut',
                    onComplete: () => {
                        setShow(false);
                        onComplete?.();
                    },
                });
            },
        });

        // Animate each character
        const chars = nameRef.current?.querySelectorAll('.char');
        if (chars) {
            tl.fromTo(
                chars,
                { y: 60, opacity: 0, rotateX: 40 },
                { y: 0, opacity: 1, rotateX: 0, duration: 0.8, stagger: 0.05, ease: 'back.out(2)' }
            );
        }

        // Animate progress bar
        tl.to(barRef.current, { width: '100%', duration: 1.2, ease: 'power2.inOut' }, '-=0.4');
        tl.to({}, { duration: 0.3 }); // Brief pause

        return () => tl.kill();
    }, [onComplete]);

    if (!show) return null;

    const name = 'Bhagat K S';

    return (
        <div className="preloader" ref={preloaderRef}>
            <div className="preloader-name" ref={nameRef}>
                {name.split('').map((char, i) => (
                    <span key={i} className="char" style={{ display: char === ' ' ? 'inline' : 'inline-block' }}>
                        {char === ' ' ? '\u00A0' : char}
                    </span>
                ))}
            </div>
            <div className="preloader-bar">
                <div className="preloader-bar-fill" ref={barRef} />
            </div>
        </div>
    );
}
