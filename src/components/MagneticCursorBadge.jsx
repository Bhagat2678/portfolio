import { useEffect, useState } from 'react';

export default function MagneticCursorBadge() {
  const [label, setLabel] = useState('');
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches ?? false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    return finePointer && !reduced;
  });

  useEffect(() => {
    if (!enabled) return undefined;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target?.closest?.('[data-cursor-label]');
      setLabel(target ? target.getAttribute('data-cursor-label') || '' : '');
    };

    const onLeave = () => setLabel('');

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled || !label) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] font-medium tracking-[0.14em] uppercase shadow-lg md:block"
      style={{
        transform: `translate3d(${pos.x + 18}px, ${pos.y + 18}px, 0)`,
        backgroundColor: 'var(--accent-signal)',
        color: 'var(--accent-signal-ink)',
      }}
    >
      {label}
    </div>
  );
}
