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

export interface BraceState {
  open: string;
  close: string;
  opacity: number;
}

export function useLogoBraces(): BraceState {
  const [state, setState] = useState<BraceState>({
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

    let cancelled = false;
    let timerId: number | undefined;
    let currentIdx = 0;

    function runGlitchBurst() {
      if (cancelled) return;

      let nextIdx = currentIdx;
      while (nextIdx === currentIdx) {
        nextIdx = Math.floor(Math.random() * BRACE_PAIRS.length);
      }
      currentIdx = nextIdx;

      const steps = 3 + Math.floor(Math.random() * 3);
      let step = 0;

      function tick() {
        if (cancelled) return;

        if (step < steps) {
          const frame =
            GLITCH_FRAMES[Math.floor(Math.random() * GLITCH_FRAMES.length)];
          const dim = Math.random() < 0.45 ? 0.35 : 1;
          setState({ open: frame[0], close: frame[1], opacity: dim });
          step += 1;
          timerId = window.setTimeout(tick, 40 + Math.floor(Math.random() * 50));
        } else {
          setState({
            open: BRACE_PAIRS[nextIdx][0],
            close: BRACE_PAIRS[nextIdx][1],
            opacity: 1,
          });
          timerId = window.setTimeout(
            runGlitchBurst,
            1400 + Math.floor(Math.random() * 2200)
          );
        }
      }

      tick();
    }

    timerId = window.setTimeout(runGlitchBurst, 1600);

    return () => {
      cancelled = true;
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, []);

  return state;
}
