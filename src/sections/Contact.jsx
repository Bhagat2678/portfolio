import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import emailjs from '@emailjs/browser';
import { personalInfo, socialLinks } from '../data/portfolio';
import {
    FaGithub, FaLinkedinIn, FaDribbble, FaXTwitter,
    FaEnvelope, FaLocationDot, FaPaperPlane, FaCheck, FaCircleExclamation,
} from 'react-icons/fa6';

const socialIconMap = {
    FaGithub, FaLinkedinIn, FaDribbble, FaXTwitter,
};

export default function Contact() {
    const sectionRef = useRef(null);
    const formRef = useRef(null);
    const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
    const headerAnimated = useRef(false);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !headerAnimated.current) {
                        headerAnimated.current = true;

                        // Section header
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

                        // Contact info slides in from left
                        const contactInfo = section.querySelector('.contact-info');
                        if (contactInfo) {
                            animate(contactInfo, {
                                opacity: [0, 1],
                                translateX: [-60, 0],
                                duration: 900,
                                delay: 200,
                                ease: 'outExpo',
                            });
                        }

                        // Contact details stagger in
                        const details = section.querySelectorAll('.contact-detail');
                        if (details.length > 0) {
                            animate(details, {
                                opacity: [0, 1],
                                translateX: [-30, 0],
                                duration: 600,
                                delay: stagger(100, { start: 500 }),
                                ease: 'outQuart',
                            });
                        }

                        // Social links pop in with scale bounce
                        const socials = section.querySelectorAll('.social-link');
                        if (socials.length > 0) {
                            animate(socials, {
                                opacity: [0, 1],
                                scale: [0, 1],
                                rotate: [180, 0],
                                duration: 600,
                                delay: stagger(80, { start: 700 }),
                                ease: 'outBack',
                            });
                        }

                        // Form slides in from right
                        const form = section.querySelector('.contact-form');
                        if (form) {
                            animate(form, {
                                opacity: [0, 1],
                                translateX: [60, 0],
                                duration: 900,
                                delay: 300,
                                ease: 'outExpo',
                            });
                        }

                        // Form inputs stagger in
                        const inputs = section.querySelectorAll('.form-group');
                        if (inputs.length > 0) {
                            animate(inputs, {
                                opacity: [0, 1],
                                translateY: [20, 0],
                                duration: 500,
                                delay: stagger(80, { start: 600 }),
                                ease: 'outQuart',
                            });
                        }

                        // Submit button
                        const submitBtn = section.querySelector('.form-submit');
                        if (submitBtn) {
                            animate(submitBtn, {
                                opacity: [0, 1],
                                translateY: [20, 0],
                                scale: [0.9, 1],
                                duration: 600,
                                delay: 900,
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

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');

        emailjs
            .sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                formRef.current,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
            )
            .then(() => {
                setStatus('success');
                formRef.current.reset();

                // Success animation on the button
                const btn = formRef.current?.parentElement?.querySelector('.form-submit');
                if (btn) {
                    animate(btn, {
                        scale: [1, 1.1, 1],
                        duration: 500,
                        ease: 'outBack',
                    });
                }

                setTimeout(() => setStatus('idle'), 5000);
            })
            .catch(() => {
                setStatus('error');

                // Shake animation on error
                const btn = formRef.current?.parentElement?.querySelector('.form-submit');
                if (btn) {
                    animate(btn, {
                        translateX: [0, -10, 10, -10, 10, 0],
                        duration: 500,
                        ease: 'inOutQuad',
                    });
                }

                setTimeout(() => setStatus('idle'), 5000);
            });
    };

    return (
        <section className="section contact" id="contact" ref={sectionRef}>
            <div className="container">
                <div className="section-label" style={{ opacity: 0 }}>Contact</div>
                <h2 className="section-title" style={{ opacity: 0 }}>
                    Let's <span className="gradient-text">connect</span>
                </h2>
                <div className="contact-grid">
                    <div className="contact-info" style={{ opacity: 0 }}>
                        <h3>Have a project in mind? Let's bring it to life.</h3>
                        <p>
                            I'm always open to discussing new projects, creative ideas, or opportunities
                            to be part of your vision. Drop me a message!
                        </p>
                        <div className="contact-detail" style={{ opacity: 0 }}>
                            <div className="contact-detail-icon"><FaEnvelope /></div>
                            <div className="contact-detail-text">
                                <label>Email</label>
                                <span>{personalInfo.email}</span>
                            </div>
                        </div>
                        <div className="contact-detail" style={{ opacity: 0 }}>
                            <div className="contact-detail-icon"><FaLocationDot /></div>
                            <div className="contact-detail-text">
                                <label>Location</label>
                                <span>{personalInfo.location}</span>
                            </div>
                        </div>
                        <div className="contact-socials">
                            {socialLinks.map((social) => {
                                const Icon = socialIconMap[social.icon];
                                return (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="social-link"
                                        aria-label={social.name}
                                        style={{ opacity: 0 }}
                                    >
                                        {Icon ? <Icon /> : null}
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                    <form className="contact-form" ref={formRef} onSubmit={handleSubmit} style={{ opacity: 0 }}>
                        <div className="form-group" style={{ opacity: 0 }}>
                            <input type="text" name="from_name" className="form-input" placeholder="Your Name" required />
                        </div>
                        <div className="form-group" style={{ opacity: 0 }}>
                            <input type="email" name="from_email" className="form-input" placeholder="Your Email" required />
                        </div>
                        <div className="form-group" style={{ opacity: 0 }}>
                            <input type="text" name="subject" className="form-input" placeholder="Subject" />
                        </div>
                        <div className="form-group" style={{ opacity: 0 }}>
                            <textarea name="message" className="form-input" placeholder="Your Message" required />
                        </div>
                        <button
                            type="submit"
                            className={`form-submit ${status !== 'idle' ? `form-submit--${status}` : ''}`}
                            disabled={status === 'sending'}
                            style={{ opacity: 0 }}
                        >
                            {status === 'idle' && <>Send Message <FaPaperPlane /></>}
                            {status === 'sending' && <>Sending...</>}
                            {status === 'success' && <>Message Sent! <FaCheck /></>}
                            {status === 'error' && <>Failed — Try Again <FaCircleExclamation /></>}
                        </button>
                    </form>
                </div>
            </div>
            <div className="section-glow" style={{ background: 'var(--accent-2)', bottom: '10%', left: '-10%' }} />
        </section>
    );
}
