import { useEffect, useRef, useState, type RefObject } from 'react';
import { KEEP_EXPLORING_CONTENT, NAV_ITEMS, type NavSectionKey } from '../data/portfolioData';

// Tracks which pages have already completed their first-load reveal during this visit
const revealedPages = new Set<NavSectionKey>();

const LOADING_DURATION_MS = 1050;

function KiroSparkleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2c.4 4.8 1.6 7.4 4 8.8 1.4.8 3.2 1.1 6 1.2-2.8.1-4.6.4-6 1.2-2.4 1.4-3.6 4-4 8.8-.4-4.8-1.6-7.4-4-8.8C6.6 12.4 4.8 12.1 2 12c2.8-.1 4.6-.4 6-1.2 2.4-1.4 3.6-4 4-8.8Z" />
    </svg>
  );
}

interface NextSectionLinkProps {
  currentPage: NavSectionKey;
  onNavClick: (section: NavSectionKey) => void;
  scrollRootRef?: RefObject<HTMLElement | null>;
}

type RevealPhase = 'idle' | 'loading' | 'revealed';

export function NextSectionLink({
  currentPage,
  onNavClick,
  scrollRootRef,
}: NextSectionLinkProps) {
  const otherPages = NAV_ITEMS.filter((item) => item.id !== currentPage);
  const containerRef = useRef<HTMLElement>(null);
  const timerRef = useRef<number | null>(null);

  const [animateReveal, setAnimateReveal] = useState(false);
  const [phase, setPhase] = useState<RevealPhase>(() =>
    revealedPages.has(currentPage) ? 'revealed' : 'idle'
  );

  useEffect(() => {
    const alreadyRevealed = revealedPages.has(currentPage);
    if (alreadyRevealed) {
      setAnimateReveal(false);
      setPhase('revealed');
      return;
    }

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      revealedPages.add(currentPage);
      setAnimateReveal(false);
      setPhase('revealed');
      return;
    }

    setAnimateReveal(true);
    setPhase('idle');

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      revealedPages.add(currentPage);
      setPhase('revealed');
      return;
    }

    let triggered = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (triggered) return;
        const entry = entries[0];
        if (!entry || !entry.isIntersecting) return;
        triggered = true;
        observer.disconnect();

        setPhase('loading');
        timerRef.current = window.setTimeout(() => {
          revealedPages.add(currentPage);
          setPhase('revealed');
          timerRef.current = null;
        }, LOADING_DURATION_MS);
      },
      {
        root: scrollRootRef?.current ?? null,
        threshold: 0.1,
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [currentPage, scrollRootRef]);

  return (
    <nav
      ref={containerRef}
      aria-label={KEEP_EXPLORING_CONTENT.ariaLabel}
      className="w-full max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 pb-6 sm:pb-7 lg:pb-8 mt-auto shrink-0"
    >
      <div className="pt-4 border-t border-outline-variant/80 flex flex-col items-start gap-2.5 min-h-[214px]">
        {phase !== 'revealed' ? (
          <div
            role="status"
            aria-live="polite"
            className="inline-flex items-center gap-2 py-0.5 text-on-surface-muted"
          >
            <KiroSparkleIcon className="w-3.5 h-3.5 text-accent-text shrink-0 kiro-sparkle" />
            <span className="font-body text-body-sm font-medium kiro-shimmer-text">
              Thinking...
            </span>
          </div>
        ) : (
          <>
            <span
              className={`font-body text-body-sm font-medium text-on-surface-muted ${
                animateReveal ? 'keep-exploring-reveal' : ''
              }`}
            >
              {KEEP_EXPLORING_CONTENT.heading}
            </span>

            <ul className="flex flex-col items-start gap-1.5 w-full">
              {otherPages.map((item, idx) => (
                <li
                  key={item.id}
                  className={animateReveal ? 'keep-exploring-reveal' : ''}
                  style={animateReveal ? { animationDelay: `${(idx + 1) * 55}ms` } : undefined}
                >
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavClick(item.id);
                    }}
                    className="group inline-flex items-start gap-2 min-h-[28px] py-1 font-body text-body-sm text-on-surface-muted [-webkit-tap-highlight-color:transparent] transition-colors duration-state-change ease-state-change motion-reduce:transition-none hover:text-primary active:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-surface rounded-sm"
                  >
                    <svg
                      className="w-[15px] h-[15px] mt-[2.5px] shrink-0 text-on-surface-muted transition-[color,transform] duration-state-change ease-state-change motion-reduce:transition-none group-hover:text-accent-text group-hover:translate-x-0.5 motion-reduce:transform-none"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 4v6a4 4 0 0 0 4 4h10" />
                      <path d="M15 10l4 4-4 4" />
                    </svg>
                    <span className="border-b border-dotted border-outline/55 dark:border-white/[0.16] pb-[1px] transition-colors duration-state-change ease-state-change motion-reduce:transition-none group-hover:border-accent-text/75">
                      {KEEP_EXPLORING_CONTENT.prompts[item.id]}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </nav>
  );
}
