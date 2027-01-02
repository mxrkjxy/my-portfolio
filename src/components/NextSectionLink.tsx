import { useContext, useEffect, useRef, useState, type RefObject } from 'react';
import { KEEP_EXPLORING_CONTENT, NAV_ITEMS, type NavSectionKey } from '../data/portfolioData';
import { PageRevisitContext } from './KiroChatPrimitives';
import { KiroSparkleIcon } from './KiroSparkleIcon';

// Tracks which pages have already completed their first-load reveal during this visit
const revealedPages = new Set<NavSectionKey>();

/** Clears cached Keep exploring reveal state for a section so its loading animation replays on fresh prompt navigation. */
export function clearRevealedPage(page: NavSectionKey): void {
  revealedPages.delete(page);
}

const LOADING_DURATION_MS = 1050;

interface NextSectionLinkProps {
  currentPage: NavSectionKey;
  onNavClick: (section: NavSectionKey) => void;
  scrollRootRef?: RefObject<HTMLElement | null>;
  enabled?: boolean;
  showDisclaimer?: boolean;
}

type RevealPhase = 'idle' | 'loading' | 'revealed';

export function NextSectionLink({
  currentPage,
  onNavClick,
  scrollRootRef,
  enabled = true,
  showDisclaimer = true,
}: NextSectionLinkProps) {
  const otherPages = NAV_ITEMS.filter(
    (item): item is typeof item & { id: Exclude<NavSectionKey, 'new'> } =>
      item.id !== currentPage && item.id !== 'new'
  );
  const containerRef = useRef<HTMLElement>(null);
  const timerRef = useRef<number | null>(null);

  const isRevisit = useContext(PageRevisitContext);
  const [animateReveal, setAnimateReveal] = useState(false);
  const [phase, setPhase] = useState<RevealPhase>(() =>
    isRevisit || revealedPages.has(currentPage) ? 'revealed' : 'idle'
  );

  useEffect(() => {
    if (isRevisit || revealedPages.has(currentPage)) {
      revealedPages.add(currentPage);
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

    if (!enabled) {
      setAnimateReveal(true);
      setPhase('idle');
      return;
    }

    setAnimateReveal(true);
    setPhase('idle');

    const el = containerRef.current;
    if (!el) {
      revealedPages.add(currentPage);
      setPhase('revealed');
      return;
    }

    const rootEl = scrollRootRef?.current ?? null;
    let triggered = false;

    const cleanupListeners = () => {
      if (rootEl) {
        rootEl.removeEventListener('scroll', checkInView);
        rootEl.removeEventListener('scrollend', checkInView);
      }
      window.removeEventListener('scroll', checkInView);
      window.removeEventListener('resize', checkInView);
    };

    const startLoading = () => {
      if (triggered) return;
      triggered = true;
      cleanupListeners();

      setPhase('loading');
      timerRef.current = window.setTimeout(() => {
        revealedPages.add(currentPage);
        setPhase('revealed');
        timerRef.current = null;
      }, LOADING_DURATION_MS);
    };

    const checkInView = () => {
      if (triggered || !containerRef.current) return;
      const rootRect = rootEl
        ? rootEl.getBoundingClientRect()
        : { top: 0, bottom: window.innerHeight, height: window.innerHeight };
      const scrollTop = rootEl ? rootEl.scrollTop : window.scrollY;
      const scrollHeight = rootEl ? rootEl.scrollHeight : document.documentElement.scrollHeight;
      const clientHeight = rootEl ? rootEl.clientHeight : window.innerHeight;
      const isScrollable = scrollHeight > clientHeight + 24;

      if (!isScrollable) {
        startLoading();
        return;
      }

      const rect = containerRef.current.getBoundingClientRect();
      const enterThreshold = Math.min(180, rootRect.height * 0.24);
      const enteredView =
        rect.top <= rootRect.bottom - enterThreshold && rect.bottom >= rootRect.top;
      const reachedBottom = scrollTop + clientHeight >= scrollHeight - 16;

      if (enteredView || reachedBottom) {
        startLoading();
      }
    };

    if (rootEl) {
      rootEl.addEventListener('scroll', checkInView, { passive: true });
      rootEl.addEventListener('scrollend', checkInView, { passive: true });
    }
    window.addEventListener('scroll', checkInView, { passive: true });
    window.addEventListener('resize', checkInView);

    const rafId = window.requestAnimationFrame(checkInView);

    return () => {
      window.cancelAnimationFrame(rafId);
      cleanupListeners();
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [currentPage, scrollRootRef, enabled]);

  const showSection = enabled || phase === 'revealed';

  return (
    <nav
      ref={containerRef}
      aria-label={KEEP_EXPLORING_CONTENT.ariaLabel}
      className={`w-full max-w-[784px] mx-auto px-5 sm:px-8 shrink-0 ${
        showDisclaimer ? 'pb-5 sm:pb-6' : 'pb-6 sm:pb-8'
      }`}
    >
      <div
        className={`pt-4 flex flex-col items-start gap-2.5 min-h-[208px] ${
          showSection ? 'border-t border-outline-variant/80' : ''
        }`}
      >
        {showSection &&
          (phase !== 'revealed' ? (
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
          ))}
      </div>

      {showDisclaimer && (
        <p
          aria-hidden={!showSection}
          className={`mt-3 pt-4 text-center font-body text-[12px] leading-[18px] text-on-surface-muted text-pretty ${
            showSection ? '' : 'invisible'
          }`}
        >
          {KEEP_EXPLORING_CONTENT.disclaimer}
        </p>
      )}
    </nav>
  );
}
