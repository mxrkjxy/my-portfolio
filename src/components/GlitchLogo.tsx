import { useEffect, useState } from 'react';

const BRACE_PAIRS: [string, string][] = [
  ['<', '/>'],
  ['{', '}'],
  ['[', ']'],
  ['(', ')'],
];

const GLITCH_FRAMES: [string, string][] = [
  ['/', '//'],
  [':', '::'],
  ['|', '||'],
  ['#', '/>'],
  ['{', ']'],
  ['[', '}'],
];

interface BraceState {
  open: string;
  close: string;
  opacity: number;
}

export function useGlitchBraces(): BraceState {
  const [brace, setBrace] = useState<BraceState>({
    open: '<',
    close: '/>',
    opacity: 1,
  });

  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    let currentIdx = 0;
    let cancelled = false;
    let timerId: number | undefined;

    const runBurst = () => {
      if (cancelled) return;
      let nextIdx = currentIdx;
      while (nextIdx === currentIdx) {
        nextIdx = Math.floor(Math.random() * BRACE_PAIRS.length);
      }
      currentIdx = nextIdx;
      const steps = 3 + Math.floor(Math.random() * 3);
      let step = 0;

      const tick = () => {
        if (cancelled) return;
        if (step < steps) {
          const frame = GLITCH_FRAMES[Math.floor(Math.random() * GLITCH_FRAMES.length)];
          const dim = Math.random() < 0.45 ? 0.35 : 1;
          setBrace({ open: frame[0], close: frame[1], opacity: dim });
          step += 1;
          timerId = window.setTimeout(tick, 40 + Math.floor(Math.random() * 50));
        } else {
          setBrace({
            open: BRACE_PAIRS[nextIdx][0],
            close: BRACE_PAIRS[nextIdx][1],
            opacity: 1,
          });
          timerId = window.setTimeout(runBurst, 1400 + Math.floor(Math.random() * 2200));
        }
      };

      tick();
    };

    timerId = window.setTimeout(runBurst, 1600);

    return () => {
      cancelled = true;
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, []);

  return brace;
}

interface GlitchLogoProps {
  brace: BraceState;
  className?: string;
}

export function GlitchLogo({ brace, className = '' }: GlitchLogoProps) {
  return (
    <a
      href="#home"
      aria-label="Mark Jay Cada — Home"
      className={`inline-flex items-baseline font-mono text-headline-sm text-primary dark:text-dark-primary tracking-tight transition-colors duration-150 ease-out hover:text-secondary dark:hover:text-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent rounded ${className}`}
    >
      <span className="inline-flex items-baseline">
        <span
          className="inline-block w-[1ch] text-right text-secondary dark:text-dark-secondary"
          style={{ opacity: brace.opacity }}
          aria-hidden="true"
        >
          {brace.open}
        </span>
        <span>MJC</span>
        <span
          className="inline-block w-[2ch] text-left text-secondary dark:text-dark-secondary"
          style={{ opacity: brace.opacity }}
          aria-hidden="true"
        >
          {brace.close}
        </span>
      </span>
    </a>
  );
}
