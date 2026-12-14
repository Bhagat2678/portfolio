import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Lock } from 'lucide-react';
import { ARCHIVE_CATEGORIES, archiveProjects } from '../data/projects';

export default function ProjectArchive() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedSlug, setExpandedSlug] = useState(null);

  const visible =
    activeCategory === 'All'
      ? archiveProjects
      : archiveProjects.filter((p) => p.category === activeCategory);

  const countFor = (cat) =>
    cat === 'All' ? archiveProjects.length : archiveProjects.filter((p) => p.category === cat).length;

  return (
    <section
      id="archive"
      className="border-y py-24 sm:py-32"
      style={{
        borderColor: 'var(--border-hairline)',
        backgroundColor: 'var(--bg-surface)',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
              02 // Engineering Archive
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              Complete Project Index
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter archive by category">
            {ARCHIVE_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setExpandedSlug(null);
                  }}
                  aria-pressed={active}
                  className="rounded-full border px-4 py-2 font-mono-tech text-xs tracking-[0.08em] uppercase transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent-signal)' : 'var(--bg-ground)',
                    borderColor: active ? 'var(--accent-signal)' : 'var(--border-hairline)',
                    color: active ? 'var(--accent-signal-ink)' : 'var(--ink-secondary)',
                  }}
                >
                  {category} ({countFor(category)})
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y border-y" style={{ borderColor: 'var(--border-hairline)' }}>
          {visible.map((project) => {
            const isOpen = expandedSlug === project.slug;
            return (
              <div key={project.slug} style={{ borderColor: 'var(--border-hairline)' }}>
                <button
                  type="button"
                  onClick={() => setExpandedSlug(isOpen ? null : project.slug)}
                  aria-expanded={isOpen}
                  className="grid w-full grid-cols-12 items-center gap-4 px-2 py-5 text-left transition-colors hover:bg-[var(--bg-elevated)] sm:px-4"
                >
                  <span className="col-span-2 font-mono-tech text-xs sm:col-span-1" style={{ color: 'var(--ink-muted)' }}>
                    {project.year}
                  </span>
                  <span className="col-span-8 font-display text-lg font-bold tracking-tight sm:col-span-4 sm:text-xl">
                    {project.title}
                  </span>
                  <span className="hidden font-mono-tech text-xs sm:col-span-3 sm:block" style={{ color: 'var(--ink-secondary)' }}>
                    {project.category}
                  </span>
                  <span className="hidden truncate font-mono-tech text-xs md:col-span-2 md:block" style={{ color: 'var(--ink-muted)' }}>
                    {project.stack.slice(0, 2).join(' · ')}
                  </span>
                  <span className="col-span-2 flex items-center justify-end gap-2 sm:col-span-2">
                    <span
                      className="hidden items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] uppercase sm:inline-flex"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        color: project.visibility === 'private' ? 'var(--ink-secondary)' : 'var(--accent-telemetry)',
                      }}
                    >
                      {project.visibility === 'private' && <Lock className="h-2.5 w-2.5" />}
                      {project.visibility}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      style={{ color: 'var(--ink-secondary)' }}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div
                    className="grid gap-6 px-4 pb-6 pt-2 md:grid-cols-12"
                    style={{ backgroundColor: 'var(--bg-elevated)' }}
                  >
                    <div className="md:col-span-8 md:col-start-2">
                      <p className="text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                        {project.summary}
                      </p>
                      <ul className="mt-4 space-y-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                        {project.highlights.map((item) => (
                          <li key={item} className="flex gap-2.5">
                            <span style={{ color: 'var(--accent-signal)' }}>—</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border px-2.5 py-1 font-mono-tech text-[11px]"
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
                    </div>

                    <div className="flex flex-col items-start justify-end gap-2 md:col-span-3 md:items-end">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-xs font-medium tracking-[0.1em] uppercase transition-opacity hover:opacity-90"
                          style={{
                            backgroundColor: 'var(--accent-signal)',
                            color: 'var(--accent-signal-ink)',
                          }}
                        >
                          View on GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-mono-tech text-xs tracking-[0.1em] uppercase"
                          style={{
                            borderColor: 'var(--border-strong)',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          <Lock className="h-3.5 w-3.5" /> Private Repository
                        </span>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-tech text-xs underline underline-offset-4"
                          style={{ color: 'var(--accent-telemetry)' }}
                        >
                          Related Paper <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
