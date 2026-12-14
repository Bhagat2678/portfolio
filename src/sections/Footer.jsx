import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/profile';
import { useScrollController } from '../context/ScrollContext';

export default function Footer() {
  const { scrollToTop } = useScrollController();

  return (
    <footer className="border-t py-8" style={{ borderColor: 'var(--border-hairline)' }}>
      <div
        className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 font-mono-tech text-xs sm:flex-row sm:px-8"
        style={{ color: 'var(--ink-muted)' }}
      >
        <p>© {new Date().getFullYear()} {personalInfo.name} · Engineered in Bengaluru</p>
        <button
          type="button"
          onClick={() => scrollToTop(false)}
          className="inline-flex items-center gap-1.5 uppercase tracking-[0.14em] transition-colors hover:text-[var(--accent-signal)]"
          style={{ color: 'var(--ink-secondary)' }}
        >
          Back to top <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
