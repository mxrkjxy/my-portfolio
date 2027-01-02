import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import { KiroSparkleIcon } from './KiroSparkleIcon';

/** True when the current page is being revisited during this session (skip entrance/loading animations). */
export const PageRevisitContext = createContext(false);

// Tracks which deferred chat turns have already revealed during this visit
const revealedTurns = new Set<string>();

/** Clears cached revealed turns for a given section so its loading animation replays on fresh prompt navigation. */
export function clearRevealedTurnsForPage(page: string): void {
  const prefix = `${page}-`;
  for (const key of revealedTurns) {
    if (key.startsWith(prefix)) {
      revealedTurns.delete(key);
    }
  }
}

const PROMPT_TRIGGER_DELAY_MS = 180;
const RESPONSE_REVEAL_DELAY_MS = 260;
const RESPONSE_SETTLE_MS = 380;
const NO_SCROLL_DELAY_MS = 520;
const MIN_SCROLL_OFFSET_PX = 96;

export function UserPromptBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[88%] sm:max-w-[75%] rounded-2xl rounded-tr-sm bg-surface-container border border-outline-variant px-4 py-3 sm:px-5 sm:py-3.5">
        <p className="font-body text-body-md font-medium text-primary text-pretty">
          <span className="sr-only">Prompt: </span>
          {text}
        </p>
      </div>
    </div>
  );
}

export function AssistantSparkleMarker() {
  return (
    <div
      className="mt-0.5 sm:mt-1 w-6 h-6 rounded-md bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0"
      aria-hidden="true"
    >
      <KiroSparkleIcon className="w-3.5 h-3.5" />
    </div>
  );
}

type TurnPhase = 'idle' | 'prompt-visible' | 'revealed';

interface DeferredChatTurnProps {
  turnKey: string;
  prompt: string;
  id?: string;
  scrollRootRef?: RefObject<HTMLElement | null>;
  onComplete?: () => void;
  children: ReactNode;
}

export function DeferredChatTurn({
  turnKey,
  prompt,
  id,
  scrollRootRef,
  onComplete,
  children,
}: DeferredChatTurnProps) {
  const isRevisit = useContext(PageRevisitContext);
  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const autoTimerRef = useRef<number | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const shouldRevealImmediately = () => {
    if (isRevisit || revealedTurns.has(turnKey)) return true;
    if (typeof window === 'undefined') return false;
    if (id && window.location.hash === `#${id}`) return true;
    if (
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return true;
    }
    return false;
  };

  const [animateEnter, setAnimateEnter] = useState(false);
  const [phase, setPhase] = useState<TurnPhase>(() =>
    shouldRevealImmediately() ? 'revealed' : 'idle'
  );

  useEffect(() => {
    if (shouldRevealImmediately()) {
      revealedTurns.add(turnKey);
      setAnimateEnter(false);
      setPhase('revealed');
      onCompleteRef.current?.();
      return;
    }

    setAnimateEnter(true);
    setPhase('idle');

    const el = containerRef.current;
    if (!el) {
      revealedTurns.add(turnKey);
      setPhase('revealed');
      return;
    }

    const rootEl = scrollRootRef?.current ?? null;
    let triggered = false;

    const cleanupListeners = () => {
      if (rootEl) {
        rootEl.removeEventListener('scroll', checkTrigger);
        rootEl.removeEventListener('scrollend', checkTrigger);
      }
      window.removeEventListener('scroll', checkTrigger);
      window.removeEventListener('resize', checkTrigger);
      if (autoTimerRef.current !== null) {
        window.clearTimeout(autoTimerRef.current);
        autoTimerRef.current = null;
      }
    };

    const startSequence = () => {
      if (triggered) return;
      triggered = true;
      cleanupListeners();

      timerRef.current = window.setTimeout(() => {
        setPhase('prompt-visible');
        timerRef.current = window.setTimeout(() => {
          revealedTurns.add(turnKey);
          setPhase('revealed');
          timerRef.current = window.setTimeout(() => {
            onCompleteRef.current?.();
            timerRef.current = null;
          }, RESPONSE_SETTLE_MS);
        }, RESPONSE_REVEAL_DELAY_MS);
      }, PROMPT_TRIGGER_DELAY_MS);
    };

    const checkTrigger = () => {
      if (triggered || !containerRef.current) return;

      const rootRect = rootEl
        ? rootEl.getBoundingClientRect()
        : { top: 0, bottom: window.innerHeight, height: window.innerHeight };

      const scrollTop = rootEl ? rootEl.scrollTop : window.scrollY;
      const scrollHeight = rootEl ? rootEl.scrollHeight : document.documentElement.scrollHeight;
      const clientHeight = rootEl ? rootEl.clientHeight : window.innerHeight;
      const isScrollable = scrollHeight > clientHeight + 24;

      if (!isScrollable) {
        if (autoTimerRef.current === null) {
          autoTimerRef.current = window.setTimeout(startSequence, NO_SCROLL_DELAY_MS);
        }
        return;
      }

      if (autoTimerRef.current !== null) {
        window.clearTimeout(autoTimerRef.current);
        autoTimerRef.current = null;
      }

      if (scrollTop < MIN_SCROLL_OFFSET_PX) return;

      const rect = containerRef.current.getBoundingClientRect();
      const enterThreshold = Math.min(200, rootRect.height * 0.28);
      const enteredView = rect.top <= rootRect.bottom - enterThreshold && rect.bottom >= rootRect.top;
      const reachedBottom = scrollTop + clientHeight >= scrollHeight - 16;

      if (enteredView || reachedBottom) {
        startSequence();
      }
    };

    if (rootEl) {
      rootEl.addEventListener('scroll', checkTrigger, { passive: true });
      rootEl.addEventListener('scrollend', checkTrigger, { passive: true });
    }
    window.addEventListener('scroll', checkTrigger, { passive: true });
    window.addEventListener('resize', checkTrigger);

    const rafId = window.requestAnimationFrame(checkTrigger);

    return () => {
      window.cancelAnimationFrame(rafId);
      cleanupListeners();
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [turnKey, id, scrollRootRef]);

  return (
    <div
      ref={containerRef}
      id={id}
      className="scroll-mt-20 pt-1 sm:pt-2 flex flex-col gap-6 sm:gap-8"
    >
      {phase === 'idle' ? (
        <div className="invisible" aria-hidden="true">
          <div className="pb-6 sm:pb-8">
            <div className="h-px w-full" />
          </div>
          <UserPromptBubble text={prompt} />
        </div>
      ) : (
        <div className={animateEnter ? 'kiro-turn-enter' : ''}>
          <div className="pb-6 sm:pb-8" aria-hidden="true">
            <div className="h-px w-full bg-outline-variant/90 dark:bg-white/[0.10]" />
          </div>
          <UserPromptBubble text={prompt} />
        </div>
      )}

      {phase === 'revealed' && (
        <div className={animateEnter ? 'kiro-turn-enter' : ''}>{children}</div>
      )}
    </div>
  );
}
