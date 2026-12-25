import { useEffect, useState } from 'react';

const BRACE_PAIRS: ReadonlyArray<[string, string]> = [
  ['<', '/>'],
  ['{', '}'],
  ['[', ']'],
  ['(', ')'],
];

const GLITCH_FRAMES: ReadonlyArray<[string, string]> = [
  ['/', '//'],
  [':', '::'],
  ['|', '||'],
  ['#', '/>'],
  ['{', ']'],
  ['[', '}'],
];

export interface LogoBraceState {
  open: string;
  close: string;
  opacity: number;
}

export function useLogoBraces(): LogoBraceState {
  const [braceState, setBraceState] = useState<LogoBraceState>({
    open: '<',
    close: '/>',
    opacity: 1,
  });

  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) return;

    let currentIdx = 0;
    let timeoutId: number | undefined;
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
          const frame = GLITCH_FRAMES[Math.floor(Math.random() * GLITCH_FRAMES.length)];
          const dim = Math.random() < 0.45 ? 0.35 : 1;
          setBraceState({ open: frame[0], close: frame[1], opacity: dim });
          step += 1;
          timeoutId = window.setTimeout(tick, 40 + Math.floor(Math.random() * 50));
        } else {
          setBraceState({
            open: BRACE_PAIRS[nextIdx][0],
            close: BRACE_PAIRS[nextIdx][1],
            opacity: 1,
          });
          timeoutId = window.setTimeout(runGlitchBurst, 1400 + Math.floor(Math.random() * 2200));
        }
      };

      tick();
    };

    timeoutId = window.setTimeout(runGlitchBurst, 1600);

    return () => {
      cancelled = true;
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  return braceState;
}
