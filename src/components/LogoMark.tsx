import type { LogoBraceState } from '../hooks/useLogoBraces';

interface LogoMarkProps {
  braceState: LogoBraceState;
  className?: string;
}

export function LogoMark({ braceState, className = '' }: LogoMarkProps) {
  return (
    <a
      href="#home"
      aria-label="Mark Jay Cada — Home"
      className={`inline-flex items-baseline font-mono text-headline-sm text-primary dark:text-dark-primary tracking-tight transition-colors duration-state-change ease-state-change hover:text-secondary dark:hover:text-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent rounded ${className}`}
    >
      <span className="inline-flex items-baseline">
        <span
          className="inline-block w-[1ch] text-right text-secondary dark:text-dark-secondary"
          style={{ opacity: braceState.opacity }}
          aria-hidden="true"
        >
          {braceState.open}
        </span>
        <span>MJC</span>
        <span
          className="inline-block w-[2ch] text-left text-secondary dark:text-dark-secondary"
          style={{ opacity: braceState.opacity }}
          aria-hidden="true"
        >
          {braceState.close}
        </span>
      </span>
    </a>
  );
}
