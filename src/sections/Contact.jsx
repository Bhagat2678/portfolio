import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { FaBookOpen, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { personalInfo, socialLinks } from '../data/profile';

const SOCIAL_ICONS = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  scholar: FaBookOpen,
};

function resolveEmailConfig(override) {
  if (override) return override;
  return {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
  };
}

export default function Contact({ emailConfig }) {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cfg = resolveEmailConfig(emailConfig);
    if (!cfg.serviceId || !cfg.templateId || !cfg.publicKey) {
      setStatus('unconfigured');
      return;
    }

    setStatus('sending');
    try {
      await emailjs.sendForm(cfg.serviceId, cfg.templateId, formRef.current, cfg.publicKey);
      setStatus('success');
      formRef.current?.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="mb-14">
        <p className="font-mono-tech text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--accent-signal)' }}>
          05 // Contact
        </p>
        <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight uppercase sm:text-6xl">
          Let&apos;s build something real.
        </h2>
      </div>

      <div className="grid gap-12 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-8 lg:col-span-5">
          <div className="space-y-5">
            <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              Open to AI/ML, Computer Vision, Systems, and Full-Stack roles, research collaborations, and ambitious product builds.
            </p>

            <div
              className="flex items-center justify-between gap-3 rounded-xl border p-4"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <Mail className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-signal)' }} />
                <span className="truncate font-mono-tech text-xs sm:text-sm">{personalInfo.email}</span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-tech text-[11px] uppercase transition-colors hover:border-[var(--accent-signal)]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="flex items-center gap-3 font-mono-tech text-xs" style={{ color: 'var(--ink-secondary)' }}>
              <MapPin className="h-4 w-4" style={{ color: 'var(--accent-telemetry)' }} />
              <span>{personalInfo.location}</span>
            </div>
          </div>

          <div className="grid gap-3">
            {socialLinks.map((social) => {
              const Icon = SOCIAL_ICONS[social.key];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="flex items-center justify-between rounded-xl border px-4 py-3.5 transition-colors hover:border-[var(--accent-signal)]"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <span className="flex items-center gap-3">
                    {Icon && <Icon className="h-4 w-4" style={{ color: 'var(--accent-signal)' }} />}
                    <span className="font-display text-sm font-bold">{social.name}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-tech text-xs" style={{ color: 'var(--ink-secondary)' }}>
                    {social.handle} <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border p-6 sm:p-8 lg:col-span-7"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-2 block font-mono-tech text-xs uppercase" style={{ color: 'var(--ink-secondary)' }}>
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="from_name"
                required
                placeholder="Your name"
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent-signal)]"
                style={{
                  backgroundColor: 'var(--bg-ground)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-primary)',
                }}
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block font-mono-tech text-xs uppercase" style={{ color: 'var(--ink-secondary)' }}>
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="from_email"
                required
                placeholder="you@domain.com"
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent-signal)]"
                style={{
                  backgroundColor: 'var(--bg-ground)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-primary)',
                }}
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="mb-2 block font-mono-tech text-xs uppercase" style={{ color: 'var(--ink-secondary)' }}>
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="Role, collaboration, or project idea"
              className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent-signal)]"
              style={{
                backgroundColor: 'var(--bg-ground)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--ink-primary)',
              }}
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-2 block font-mono-tech text-xs uppercase" style={{ color: 'var(--ink-secondary)' }}>
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              placeholder="Tell me what you are building..."
              className="w-full resize-y rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent-signal)]"
              style={{
                backgroundColor: 'var(--bg-ground)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--ink-primary)',
              }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-mono-tech text-xs font-medium tracking-[0.14em] uppercase transition-opacity hover:opacity-90 disabled:opacity-60"
              style={{
                backgroundColor: 'var(--accent-signal)',
                color: 'var(--accent-signal-ink)',
              }}
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'} <Send className="h-3.5 w-3.5" />
            </button>

            {status === 'success' && (
              <p role="status" className="font-mono-tech text-xs" style={{ color: 'var(--accent-telemetry)' }}>
                Message sent — I&apos;ll get back to you soon.
              </p>
            )}

            {status === 'error' && (
              <p role="alert" className="font-mono-tech text-xs" style={{ color: 'var(--accent-signal)' }}>
                Delivery failed — please retry or email {personalInfo.email}.
              </p>
            )}

            {status === 'unconfigured' && (
              <p role="status" className="font-mono-tech text-xs" style={{ color: 'var(--ink-secondary)' }}>
                Form relay not configured locally.{' '}
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="underline underline-offset-4"
                  style={{ color: 'var(--accent-signal)' }}
                >
                  Email directly
                </a>
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
