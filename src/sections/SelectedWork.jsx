import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Lock } from 'lucide-react';
import { flagshipProjects } from '../data/projects';
import ProjectArtwork from '../components/ProjectArtwork';

gsap.registerPlugin(ScrollTrigger);

export default function SelectedWork() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    if (reduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.flagship-card').forEach((card) => {
        gsap.from(card, {
          y: 42,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div
        className="mb-16 flex flex-col justify-between gap-6 border-b pb-8 md:flex-row md:items-end"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div>
          <p className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
            01 // Selected Work
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
            Flagship Case Studies
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
          Seven engineered systems across robotics, edge AI, computer vision, Graph RAG, legal AI, SaaS, and pure C23. Click any project for its full breakdown.
        </p>
      </div>

      <div className="flex flex-col gap-20">
        {flagshipProjects.map((project, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <article
              key={project.slug}
              className="flagship-card group grid items-center gap-8 border-b pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <Link
                to={`/work/${project.slug}`}
                aria-label={`View case study: ${project.title}`}
                data-cursor-label="VIEW CASE ↗"
                className={`block transition-transform duration-300 group-hover:-translate-y-1 lg:col-span-7 ${
                  reversed ? 'lg:order-2' : ''
                }`}
              >
                <ProjectArtwork slug={project.slug} title={project.title} />
              </Link>

              <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                <div className="mb-4 flex flex-wrap items-center gap-3 font-mono-tech text-xs uppercase">
                  <span className="font-display text-2xl font-extrabold" style={{ color: 'var(--accent-signal)' }}>
                    {project.index}
                  </span>
                  <span style={{ color: 'var(--ink-secondary)' }}>{project.domain}</span>
                  <span
                    className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] tracking-[0.12em]"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      color: project.visibility === 'private' ? 'var(--ink-secondary)' : 'var(--accent-telemetry)',
                    }}
                  >
                    {project.visibility === 'private' && <Lock className="h-2.5 w-2.5" />}
                    {project.visibility}
                  </span>
                </div>

                <h3 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  <Link
                    to={`/work/${project.slug}`}
                    className="transition-colors hover:text-[var(--accent-signal)]"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-1.5 font-mono-tech text-xs tracking-[0.06em]" style={{ color: 'var(--ink-muted)' }}>
                  {project.metric}
                </p>

                <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border px-2.5 py-1 font-mono-tech text-[11px]"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7">
                  <Link
                    to={`/work/${project.slug}`}
                    className="inline-flex items-center gap-2 font-mono-tech text-xs font-medium tracking-[0.16em] uppercase transition-colors hover:text-[var(--accent-signal)]"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    Explore Case Study <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
