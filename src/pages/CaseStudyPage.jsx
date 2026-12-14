import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from 'lucide-react';
import { getNextProject, getProjectBySlug } from '../data/projects';
import ProjectArtwork from '../components/ProjectArtwork';
import NotFoundPage from './NotFoundPage';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const nextProject = getNextProject(project.slug);

  return (
    <article className="mx-auto max-w-5xl px-5 pt-28 pb-24 sm:px-8">
      <div className="mb-10 flex items-center justify-between font-mono-tech text-xs uppercase">
        <Link
          to="/#work"
          className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent-signal)]"
          style={{ color: 'var(--ink-secondary)' }}
        >
          <ArrowLeft className="h-4 w-4" /> All Selected Work
        </Link>
        <span style={{ color: 'var(--accent-signal)' }}>{project.index} / 07</span>
      </div>

      <header>
        <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs uppercase">
          <span style={{ color: 'var(--accent-telemetry)' }}>{project.domain}</span>
          <span style={{ color: 'var(--ink-muted)' }}>·</span>
          <span style={{ color: 'var(--ink-secondary)' }}>{project.year}</span>
        </div>

        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-3 text-lg sm:text-xl" style={{ color: 'var(--ink-secondary)' }}>
          {project.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-xs font-medium tracking-[0.12em] uppercase transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent-signal)',
                color: 'var(--accent-signal-ink)',
              }}
            >
              View Repository <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-mono-tech text-xs tracking-[0.12em] uppercase"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-secondary)',
              }}
            >
              <Lock className="h-3.5 w-3.5" /> Private Repository
            </span>
          )}
        </div>
      </header>

      <div className="mt-10">
        <ProjectArtwork slug={project.slug} title={project.title} />
      </div>

      <dl
        className="mt-10 grid gap-6 border-y py-6 sm:grid-cols-3"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div>
          <dt className="font-mono-tech text-[11px] uppercase" style={{ color: 'var(--ink-muted)' }}>
            Role
          </dt>
          <dd className="mt-1 text-sm font-medium">{project.role}</dd>
        </div>
        <div>
          <dt className="font-mono-tech text-[11px] uppercase" style={{ color: 'var(--ink-muted)' }}>
            Key Signal
          </dt>
          <dd className="mt-1 text-sm font-medium">{project.metric}</dd>
        </div>
        <div>
          <dt className="font-mono-tech text-[11px] uppercase" style={{ color: 'var(--ink-muted)' }}>
            Visibility
          </dt>
          <dd className="mt-1 font-mono-tech text-sm uppercase">{project.visibility}</dd>
        </div>
      </dl>

      <div className="mt-12 space-y-12">
        <section>
          <h2 className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
            01 // The Challenge
          </h2>
          <p className="mt-3 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-secondary)' }}>
            {project.challenge}
          </p>
        </section>

        <section>
          <h2 className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
            02 // Architecture &amp; Engineering
          </h2>
          <p className="mt-3 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-secondary)' }}>
            {project.architecture}
          </p>
        </section>

        <section>
          <h2 className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
            03 // Key Outcomes
          </h2>
          <ul className="mt-4 space-y-3 text-base leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span style={{ color: 'var(--accent-signal)' }}>—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border px-3 py-1.5 font-mono-tech text-xs"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-secondary)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-20 border-t pt-10" style={{ borderColor: 'var(--border-hairline)' }}>
        <p className="font-mono-tech text-xs tracking-[0.18em] uppercase" style={{ color: 'var(--ink-muted)' }}>
          Next Case Study
        </p>
        <Link
          to={`/work/${nextProject.slug}`}
          className="mt-3 flex items-center justify-between gap-4 rounded-2xl border p-6 transition-colors hover:border-[var(--accent-signal)] sm:p-8"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div>
            <span className="font-mono-tech text-xs" style={{ color: 'var(--accent-signal)' }}>
              {nextProject.index} // {nextProject.domain}
            </span>
            <p className="mt-1 font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
              {nextProject.title}
            </p>
          </div>
          <ArrowRight className="h-6 w-6 shrink-0" style={{ color: 'var(--accent-signal)' }} />
        </Link>
      </div>
    </article>
  );
}
