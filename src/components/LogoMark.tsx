import { LogoBraceState } from '../hooks/useLogoBraces';

interface LogoMarkProps {
  braces: LogoBraceState;
  onClick?: () => void;
  className?: string;
}

export function LogoMark({ braces, onClick, className = '' }: LogoMarkProps) {
  return (
    <a
      href="#home"
      onClick={onClick}
      aria-label="Mark Jay Cada — Home"
      className={`inline-flex items-baseline font-mono text-headline-sm text-primary tracking-tight transition-colors duration-state-change ease-state-change hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent rounded whitespace-nowrap shrink-0 ${className}`}
    >
      <span className="inline-flex items-baseline">
        <span
          className="inline-block w-[1ch] text-right text-accent"
          style={{ opacity: braces.opacity }}
          aria-hidden="true"
        >
          {braces.open}
        </span>
        <span>MJC</span>
        <span
          className="inline-block w-[2ch] text-left text-accent"
          style={{ opacity: braces.opacity }}
          aria-hidden="true"
        >
          {braces.close}
        </span>
      </span>
    </a>
  );
}
