import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useScrollController } from '../context/ScrollContext';
import { personalInfo } from '../data/profile';

const NAV_ITEMS = [
  { label: 'Work', hash: '#work' },
  { label: 'Archive', hash: '#archive' },
  { label: 'About', hash: '#about' },
  { label: 'Research', hash: '#research' },
  { label: 'Contact', hash: '#contact' },
];

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const { scrollToHash, stopScroll, startScroll } = useScrollController();
  const location = useLocation();
  const navigate = useNavigate();
  const routeKey = `${location.pathname}${location.hash}`;
  const [openRouteKey, setOpenRouteKey] = useState(null);
  const menuOpen = openRouteKey === routeKey;
  const setMenuOpen = (next) => {
    setOpenRouteKey((prev) => {
      const currentlyOpen = prev === routeKey;
      const shouldOpen = typeof next === 'function' ? next(currentlyOpen) : next;
      return shouldOpen ? routeKey : null;
    });
  };
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    stopScroll();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenRouteKey(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      startScroll();
    };
  }, [menuOpen, stopScroll, startScroll]);

  const handleSectionClick = (e, hash) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/' + hash);
      return;
    }
    scrollToHash(hash);
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md transition-colors duration-300"
        style={{
          backgroundColor: 'var(--bg-nav)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div
          aria-hidden="true"
          className="h-[2px] origin-left transition-transform duration-75"
          style={{
            backgroundColor: 'var(--accent-signal)',
            transform: `scaleX(${progress})`,
          }}
        />
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8"
        >
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="font-mono-tech text-xs font-medium tracking-[0.22em] uppercase transition-colors hover:opacity-80"
            style={{ color: 'var(--ink-primary)' }}
          >
            {personalInfo.monogram}
          </Link>

          <ul className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.hash}>
                <a
                  href={`/${item.hash}`}
                  onClick={(e) => handleSectionClick(e, item.hash)}
                  className="font-mono-tech text-xs tracking-[0.14em] uppercase transition-colors hover:text-[var(--accent-signal)]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-[var(--accent-signal)]"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
              }}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-xs font-medium tracking-[0.1em] uppercase transition-opacity hover:opacity-90 sm:inline-flex"
              style={{
                backgroundColor: 'var(--accent-signal)',
                color: 'var(--accent-signal-ink)',
              }}
            >
              Resume <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border md:hidden"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
              }}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between px-6 pt-24 pb-10 md:hidden"
          style={{ backgroundColor: 'var(--bg-ground)' }}
        >
          <ul className="flex flex-col gap-5">
            {NAV_ITEMS.map((item, i) => (
              <li key={item.hash}>
                <a
                  href={`/${item.hash}`}
                  onClick={(e) => handleSectionClick(e, item.hash)}
                  className="flex items-baseline gap-4 font-display text-3xl font-extrabold tracking-tight"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  <span className="font-mono-tech text-xs" style={{ color: 'var(--accent-signal)' }}>
                    0{i + 1}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4 border-t pt-6" style={{ borderColor: 'var(--border-hairline)' }}>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-mono-tech text-xs font-medium tracking-[0.14em] uppercase"
              style={{
                backgroundColor: 'var(--accent-signal)',
                color: 'var(--accent-signal-ink)',
              }}
            >
              Download Resume <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="font-mono-tech text-xs" style={{ color: 'var(--ink-muted)' }}>
              {personalInfo.coordinates}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
