import { useEffect, useRef, useState } from 'react';
import { animate, createTimeline, stagger } from 'animejs';

export default function Preloader({ onComplete }) {
    const preloaderRef = useRef(null);
    const nameRef = useRef(null);
    const barRef = useRef(null);
    const [show, setShow] = useState(true);

    useEffect(() => {
        const tl = createTimeline({
            onComplete: () => {
                // Slide the preloader up with anime.js
                animate(preloaderRef.current, {
                    translateY: '-100%',
                    duration: 800,
                    ease: 'inOutQuart',
                    onComplete: () => {
                        setShow(false);
                        onComplete?.();
                    },
                });
            },
        });

        // Animate each character with a bouncy entrance
        const chars = nameRef.current?.querySelectorAll('.char');
        if (chars && chars.length > 0) {
            tl.add(chars, {
                translateY: [60, 0],
                opacity: [0, 1],
                rotateX: [40, 0],
                duration: 800,
                delay: stagger(50),
                ease: 'outBack',
            });
        }

        // Animate progress bar fill
        tl.add(barRef.current, {
            width: '100%',
            duration: 1200,
            ease: 'inOutQuad',
        }, '-=400');

        // Brief pause before exiting
        tl.add(barRef.current, {
            opacity: 1,
            duration: 300,
        });

        return () => tl.cancel();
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
