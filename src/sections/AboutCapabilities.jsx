import { aboutBio, capabilityDomains } from '../data/profile';

export default function AboutCapabilities() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
            03 // About & Capabilities
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Research rigor meets production craft.
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
            {aboutBio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {capabilityDomains.map((domain) => (
            <div
              key={domain.id}
              className="flex flex-col justify-between rounded-2xl border p-6 transition-colors hover:border-[var(--border-strong)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div>
                <div className="flex items-center justify-between font-mono-tech text-xs">
                  <span style={{ color: 'var(--accent-signal)' }}>{domain.index}</span>
                  <span style={{ color: 'var(--ink-muted)' }}>DOMAIN</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold tracking-tight">{domain.title}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {domain.summary}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {domain.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border px-2.5 py-1 font-mono-tech text-[11px]"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
