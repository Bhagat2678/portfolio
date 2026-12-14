import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import TerrainCanvas from '../components/TerrainCanvas';
import { disciplineMarquee, heroStats, personalInfo } from '../data/profile';

export default function Hero() {
  const rootRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    if (reduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-10"
    >
      <TerrainCanvas />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 25% 45%, color-mix(in srgb, var(--bg-ground) 72%, transparent) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-12 sm:px-8">
        <div className="hero-reveal mb-8 flex flex-wrap items-center gap-4 font-mono-tech text-xs tracking-[0.16em] uppercase">
          <span
            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-primary)',
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--accent-telemetry)' }}
            />
            {personalInfo.availability}
          </span>
          <span style={{ color: 'var(--ink-secondary)' }}>{personalInfo.coordinates}</span>
        </div>

        <h1 className="hero-reveal font-display text-[clamp(3.2rem,10.5vw,8.75rem)] leading-[0.9] font-extrabold tracking-[-0.04em] uppercase">
          {personalInfo.name}
        </h1>

        <div className="hero-reveal mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-display text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
              {personalInfo.headline}
            </p>
            <p
              className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {personalInfo.subheadline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-mono-tech text-xs font-medium tracking-[0.14em] uppercase transition-transform duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--accent-signal)',
                color: 'var(--accent-signal-ink)',
              }}
            >
              Selected Work <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 font-mono-tech text-xs font-medium tracking-[0.14em] uppercase transition-colors hover:border-[var(--accent-signal)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-primary)',
              }}
            >
              Resume PDF <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div
          className="hero-reveal mt-14 grid grid-cols-3 gap-6 border-t pt-7 sm:max-w-xl"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          {heroStats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                {stat.value}
              </div>
              <div
                className="mt-1 font-mono-tech text-[11px] tracking-[0.12em] uppercase"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative z-10 overflow-hidden border-y py-3"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div
          className="animate-marquee gap-10 font-mono-tech text-xs tracking-[0.22em] uppercase"
          style={{ color: 'var(--ink-secondary)' }}
        >
          {[...disciplineMarquee, ...disciplineMarquee].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-10">
              <span>{item}</span>
              <span style={{ color: 'var(--accent-signal)' }}>//</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
