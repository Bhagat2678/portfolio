import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[72vh] max-w-3xl flex-col items-start justify-center px-5 pt-28 pb-20 sm:px-8">
      <p className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
        404 // Route Not Found
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
        Page not found
      </h1>
      <p className="mt-4 text-base" style={{ color: 'var(--ink-secondary)' }}>
        The case study or page you requested doesn&apos;t exist or has moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono-tech text-xs font-medium tracking-[0.14em] uppercase"
        style={{
          backgroundColor: 'var(--accent-signal)',
          color: 'var(--accent-signal-ink)',
        }}
      >
        <ArrowLeft className="h-4 w-4" /> Return Home
      </Link>
    </section>
  );
}
