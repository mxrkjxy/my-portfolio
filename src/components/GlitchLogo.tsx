export interface BraceState {
  open: string;
  close: string;
  opacity: number;
}

interface GlitchLogoProps {
  braces: BraceState;
  onNavigate?: () => void;
  className?: string;
}

export function GlitchLogo({ braces, onNavigate, className = '' }: GlitchLogoProps) {
  return (
    <a
      href="#home"
      onClick={onNavigate}
      aria-label="Mark Jay Cada — Home"
      className={`inline-flex items-baseline font-mono text-headline-sm text-primary dark:text-dark-primary tracking-tight transition-colors duration-state-change ease-state-change hover:text-secondary dark:hover:text-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent rounded whitespace-nowrap shrink-0 ${className}`}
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
