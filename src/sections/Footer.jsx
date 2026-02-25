import { personalInfo } from '../data/portfolio';
import { FaArrowUp } from 'react-icons/fa6';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <p className="footer-text">
                © {year} <span>{personalInfo.name}</span>. Crafted with passion.
            </p>
            <button
                className="back-to-top"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Back to top"
            >
                <FaArrowUp />
            </button>
        </footer>
    );
}
