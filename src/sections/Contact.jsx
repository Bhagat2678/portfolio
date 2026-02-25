import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalInfo, socialLinks } from '../data/portfolio';
import {
    FaGithub, FaLinkedinIn, FaDribbble, FaXTwitter,
    FaEnvelope, FaLocationDot, FaPaperPlane,
} from 'react-icons/fa6';

gsap.registerPlugin(ScrollTrigger);

const socialIconMap = {
    FaGithub, FaLinkedinIn, FaDribbble, FaXTwitter,
};

export default function Contact() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.contact-info', {
                scrollTrigger: { trigger: '.contact-grid', start: 'top 75%' },
                x: -50, opacity: 0, duration: 0.8, ease: 'power3.out',
            });
            gsap.from('.contact-form', {
                scrollTrigger: { trigger: '.contact-grid', start: 'top 75%' },
                x: 50, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.15,
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Placeholder — connect to a backend or service like Formspree
        alert('Thanks for your message! (This is a placeholder — connect a backend service)');
    };

    return (
        <section className="section contact" id="contact" ref={sectionRef}>
            <div className="container">
                <div className="section-label">Contact</div>
                <h2 className="section-title">
                    Let's <span className="gradient-text">connect</span>
                </h2>
                <div className="contact-grid">
                    <div className="contact-info">
                        <h3>Have a project in mind? Let's bring it to life.</h3>
                        <p>
                            I'm always open to discussing new projects, creative ideas, or opportunities
                            to be part of your vision. Drop me a message!
                        </p>
                        <div className="contact-detail">
                            <div className="contact-detail-icon"><FaEnvelope /></div>
                            <div className="contact-detail-text">
                                <label>Email</label>
                                <span>{personalInfo.email}</span>
                            </div>
                        </div>
                        <div className="contact-detail">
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
                                    >
                                        {Icon ? <Icon /> : null}
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <input type="text" className="form-input" placeholder="Your Name" required />
                        </div>
                        <div className="form-group">
                            <input type="email" className="form-input" placeholder="Your Email" required />
                        </div>
                        <div className="form-group">
                            <input type="text" className="form-input" placeholder="Subject" />
                        </div>
                        <div className="form-group">
                            <textarea className="form-input" placeholder="Your Message" required />
                        </div>
                        <button type="submit" className="form-submit">
                            Send Message <FaPaperPlane />
                        </button>
                    </form>
                </div>
            </div>
            <div className="section-glow" style={{ background: 'var(--accent-2)', bottom: '10%', left: '-10%' }} />
        </section>
    );
}
