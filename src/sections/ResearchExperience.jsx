import { ArrowUpRight, Award, BookOpen, GraduationCap } from 'lucide-react';
import {
  certifications,
  educationItem,
  experienceItems,
  publications,
  workshops,
} from '../data/credentials';

export default function ResearchExperience() {
  return (
    <section
      id="research"
      className="border-y py-24 sm:py-32"
      style={{
        borderColor: 'var(--border-hairline)',
        backgroundColor: 'var(--bg-surface)',
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14">
          <p className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
            04 // Research & Credentials
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Publications, Leadership & Education
          </h2>
        </div>

        <div className="mb-16">
          <div
            className="mb-6 flex items-center gap-2 font-mono-tech text-xs tracking-[0.16em] uppercase"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <BookOpen className="h-4 w-4" style={{ color: 'var(--accent-telemetry)' }} />
            Published Papers ({publications.length})
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {publications.map((paper) => (
              <article
                key={paper.id}
                className="flex flex-col justify-between rounded-2xl border p-6 sm:p-7"
                style={{
                  backgroundColor: 'var(--bg-ground)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div>
                  <span className="font-mono-tech text-xs" style={{ color: 'var(--accent-signal)' }}>
                    {paper.year} // PUBLISHED
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight">
                    {paper.title}
                  </h3>
                  <p className="mt-2 font-mono-tech text-xs leading-relaxed" style={{ color: 'var(--accent-telemetry)' }}>
                    {paper.venue}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {paper.summary}
                  </p>
                  <p className="mt-3 font-mono-tech text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    Authors: {paper.authors}
                  </p>
                </div>
                <div className="mt-6">
                  <a
                    href={paper.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium tracking-[0.12em] uppercase transition-colors hover:text-[var(--accent-signal)]"
                  >
                    Semantic Scholar <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            {experienceItems.map((exp) => (
              <div
                key={exp.id}
                className="rounded-2xl border p-6 sm:p-7"
                style={{
                  backgroundColor: 'var(--bg-ground)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs">
                  <span style={{ color: 'var(--accent-signal)' }}>{exp.organization}</span>
                  <span style={{ color: 'var(--ink-muted)' }}>{exp.period}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">{exp.role}</h3>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span style={{ color: 'var(--accent-signal)' }}>—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div
              className="rounded-2xl border p-6 sm:p-7"
              style={{
                backgroundColor: 'var(--bg-ground)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs">
                <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--accent-telemetry)' }}>
                  <GraduationCap className="h-4 w-4" /> EDUCATION
                </span>
                <span style={{ color: 'var(--ink-muted)' }}>{educationItem.period}</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold tracking-tight">{educationItem.degree}</h3>
              <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {educationItem.institution} · {educationItem.location}
              </p>
              <p className="mt-3 font-mono-tech text-xs" style={{ color: 'var(--ink-primary)' }}>
                CGPA: <span style={{ color: 'var(--accent-signal)' }}>{educationItem.cgpa}</span>
              </p>
            </div>
          </div>

          <div
            className="flex flex-col justify-between rounded-2xl border p-6 sm:p-7 lg:col-span-5"
            style={{
              backgroundColor: 'var(--bg-ground)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div>
              <div
                className="flex items-center gap-2 font-mono-tech text-xs tracking-[0.16em] uppercase"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <Award className="h-4 w-4" style={{ color: 'var(--accent-signal)' }} />
                Certifications
              </div>
              <ul className="mt-4 divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                {certifications.map((cert) => (
                  <li key={cert.name} className="py-3 first:pt-0">
                    <p className="text-sm font-semibold">{cert.name}</p>
                    <p className="mt-0.5 font-mono-tech text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {cert.date ? `${cert.issuer} · ${cert.date}` : cert.issuer}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t pt-5" style={{ borderColor: 'var(--border-hairline)' }}>
              <p className="font-mono-tech text-xs tracking-[0.16em] uppercase" style={{ color: 'var(--ink-secondary)' }}>
                Hands-On Workshops
              </p>
              <ul className="mt-3 space-y-2">
                {workshops.map((w) => (
                  <li key={w.name} className="text-sm">
                    <span className="font-medium">{w.name}</span>{' '}
                    <span className="font-mono-tech text-xs" style={{ color: 'var(--ink-muted)' }}>
                      — {w.host}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
