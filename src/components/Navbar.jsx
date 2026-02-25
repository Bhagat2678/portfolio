import { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolio';

const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            // Active section detection
            const sections = navItems.map((item) => document.querySelector(item.href)).filter(Boolean);
            for (let i = sections.length - 1; i >= 0; i--) {
                const rect = sections[i].getBoundingClientRect();
                if (rect.top <= 200) {
                    setActiveSection(navItems[i].href);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e, href) => {
        e.preventDefault();
        setMenuOpen(false);
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
                <a href="#" className="nav-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                    {personalInfo.firstName}<span>.</span>
                </a>
                <div className="nav-links">
                    {navItems.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className={`nav-link${activeSection === item.href ? ' active' : ''}`}
                            onClick={(e) => handleNavClick(e, item.href)}
                        >
                            {item.label}
                        </a>
                    ))}
                    <a href="#contact" className="nav-cta" onClick={(e) => handleNavClick(e, '#contact')}>
                        Let's Talk
                    </a>
                </div>
                <button
                    className={`nav-hamburger${menuOpen ? ' open' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span /><span /><span />
                </button>
            </nav>
            <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
                {navItems.map((item) => (
                    <a
                        key={item.href}
                        href={item.href}
                        className={`nav-link${activeSection === item.href ? ' active' : ''}`}
                        onClick={(e) => handleNavClick(e, item.href)}
                    >
                        {item.label}
                    </a>
                ))}
                <a href="#contact" className="nav-cta" onClick={(e) => handleNavClick(e, '#contact')}>
                    Let's Talk
                </a>
            </div>
        </>
    );
}
