import { useEffect, useState, type MouseEvent } from 'react';
import { SITE_META } from '../data/portfolioData';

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

export function useAnimatedBraces(): BraceState {
  const [braces, setBraces] = useState<BraceState>({
    open: BRACE_PAIRS[0][0],
    close: BRACE_PAIRS[0][1],
    opacity: 1,
  });

  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    let currentIdx = 0;
    let timerId: number | undefined;
    let cancelled = false;

    const runGlitchBurst = () => {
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
          const g = GLITCH_FRAMES[Math.floor(Math.random() * GLITCH_FRAMES.length)];
          const dim = Math.random() < 0.45 ? 0.35 : 1;
          setBraces({ open: g[0], close: g[1], opacity: dim });
          step += 1;
          timerId = window.setTimeout(tick, 40 + Math.floor(Math.random() * 50));
        } else {
          setBraces({
            open: BRACE_PAIRS[nextIdx][0],
            close: BRACE_PAIRS[nextIdx][1],
            opacity: 1,
          });
          timerId = window.setTimeout(runGlitchBurst, 1400 + Math.floor(Math.random() * 2200));
        }
      };

      tick();
    };

    timerId = window.setTimeout(runGlitchBurst, 1600);

    return () => {
      cancelled = true;
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, []);

  return braces;
}

interface AnimatedLogoProps {
  braces: BraceState;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

export function AnimatedLogo({ braces, onClick, className = '' }: AnimatedLogoProps) {
  return (
    <a
      href={import.meta.env.BASE_URL}
      onClick={onClick}
      aria-label={SITE_META.brandHomeAriaLabel}
      className={`inline-flex items-baseline font-mono text-headline-sm text-primary tracking-tight transition-colors duration-state-change ease-state-change hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent rounded whitespace-nowrap shrink-0 ${className}`}
    >
      <span className="inline-flex items-baseline">
        <span
          className="inline-block w-[1ch] text-right text-accent-text"
          style={{ opacity: braces.opacity }}
          aria-hidden="true"
        >
          {braces.open}
        </span>
        <span>{SITE_META.brandLetters}</span>
        <span
          className="inline-block w-[2ch] text-left text-accent-text"
          style={{ opacity: braces.opacity }}
          aria-hidden="true"
        >
          {braces.close}
        </span>
      </span>
    </a>
  );
}
