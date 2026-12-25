export interface BraceState {
  open: string;
  close: string;
  opacity: number;
}

interface AnimatedLogoProps {
  brace: BraceState;
  className?: string;
}

export function AnimatedLogo({ brace, className = '' }: AnimatedLogoProps) {
  return (
    <a
      href="#home"
      aria-label="Mark Jay Cada — Home"
      className={`inline-flex items-baseline font-mono text-headline-sm text-primary tracking-tight transition-colors duration-150 ease-out hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent rounded ${className}`}
    >
      <span className="inline-flex items-baseline">
        <span
          className="inline-block w-[1ch] text-right text-secondary"
          style={{ opacity: brace.opacity }}
          aria-hidden="true"
        >
          {brace.open}
        </span>
        <span>MJC</span>
        <span
          className="inline-block w-[2ch] text-left text-secondary"
          style={{ opacity: brace.opacity }}
          aria-hidden="true"
        >
          {brace.close}
        </span>
      </span>
    </a>
  );
}
