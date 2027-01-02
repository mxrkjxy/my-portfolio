import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import {
  KEEP_EXPLORING_CONTENT,
  NAV_ITEMS,
  NEW_PAGE_CONTENT,
  type NavSectionKey,
} from '../data/portfolioData';
import {
  getDelayForPhase,
  matchPromptToSection,
  shouldSubmitPromptOnKeyDown,
  stepPromptTyper,
  type PromptTyperState,
} from '../utils/promptTyper';

interface PromptComposerDockProps {
  mode: 'cycling' | 'static';
  activePage: NavSectionKey;
  onNavClick: (section: NavSectionKey) => void;
  /** Optional background surface class matching the host page (used for dock & top fade). */
  variant?: 'new' | 'page';
  /** Optional bottom row rendered inside the prompt box card (used on the New welcome page). */
  footerSlot?: ReactNode;
}

export function PromptComposerDock({
  mode,
  activePage,
  onNavClick,
  variant = mode === 'cycling' ? 'new' : 'page',
  footerSlot,
}: PromptComposerDockProps) {
  const isCycling = mode === 'cycling';
  const [isPromptHovered, setIsPromptHovered] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [userInput, setUserInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const isAutoFocusingRef = useRef(false);

  const promptTexts = useMemo(
    () => NEW_PAGE_CONTENT.prompts.map((item) => item.text),
    []
  );

  const hasUserText = userInput.trim().length > 0;
  const shouldPauseTyper = !isCycling || isPromptHovered || hasInteracted || hasUserText;

  useEffect(() => {
    const isCoarsePointer =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(pointer: coarse)').matches;
    if (isCoarsePointer || !inputRef.current) return;
    isAutoFocusingRef.current = true;
    inputRef.current.focus({ preventScroll: true });
    isAutoFocusingRef.current = false;
  }, []);

  const [typerState, setTyperState] = useState<PromptTyperState>(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion && promptTexts.length > 0) {
      return { promptIndex: 0, charIndex: promptTexts[0].length, phase: 'ready' };
    }
    return { promptIndex: 0, charIndex: 0, phase: 'typing' };
  });

  useEffect(() => {
    if (shouldPauseTyper || promptTexts.length === 0) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const delay = getDelayForPhase(typerState);
    const timerId = window.setTimeout(() => {
      setTyperState((prev) => stepPromptTyper(prev, promptTexts));
    }, delay);

    return () => window.clearTimeout(timerId);
  }, [typerState, shouldPauseTyper, promptTexts]);

  const staticPrompt =
    activePage !== 'new'
      ? KEEP_EXPLORING_CONTENT.prompts[activePage]
      : NEW_PAGE_CONTENT.prompts[0].text;

  const currentPrompt = isCycling
    ? NEW_PAGE_CONTENT.prompts[typerState.promptIndex % NEW_PAGE_CONTENT.prompts.length]
    : { target: activePage, text: staticPrompt };

  const typedText = currentPrompt.text.slice(0, typerState.charIndex);
  const matchedSection = hasUserText ? matchPromptToSection(userInput) : null;
  const isSameSection = matchedSection === activePage;
  const matchedLabel = matchedSection
    ? NAV_ITEMS.find((item) => item.id === matchedSection)?.label ?? matchedSection
    : null;

  const canNavigateOnEmpty = isCycling;
  const isSendReady = hasUserText
    ? Boolean(matchedSection && !isSameSection)
    : canNavigateOnEmpty && (hasInteracted || typerState.phase === 'ready');

  const currentTarget: NavSectionKey | null = hasUserText
    ? matchedSection && !isSameSection
      ? matchedSection
      : null
    : canNavigateOnEmpty
      ? currentPrompt.target
      : null;

  const hintText = hasUserText
    ? matchedLabel
      ? isSameSection
        ? `Already on ${matchedLabel} — try another section`
        : `Press Enter or send to open ${matchedLabel}`
      : 'Try profile, experience, services, tech stack, projects, or contact'
    : isCycling
      ? hasInteracted
        ? 'Type a topic or press Enter to open this section'
        : NEW_PAGE_CONTENT.sendHintLabel
      : 'Try profile, experience, services, tech stack, projects, or contact';

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (hasUserText) {
      if (matchedSection && !isSameSection) {
        setUserInput('');
        setHasInteracted(false);
        onNavClick(matchedSection);
      } else {
        inputRef.current?.focus();
      }
      return;
    }

    if (canNavigateOnEmpty) {
      onNavClick(currentPrompt.target);
    } else {
      inputRef.current?.focus();
    }
  };

  const currentTargetRef = useRef<NavSectionKey | null>(currentTarget);
  currentTargetRef.current = currentTarget;
  const onNavClickRef = useRef(onNavClick);
  onNavClickRef.current = onNavClick;

  useEffect(() => {
    if (!isCycling) return;

    const handleGlobalKeyDown = (e: globalThis.KeyboardEvent) => {
      const target = e.target instanceof HTMLElement ? e.target : null;
      const shouldSubmit = shouldSubmitPromptOnKeyDown({
        key: e.key,
        defaultPrevented: e.defaultPrevented,
        repeat: e.repeat,
        isComposing: e.isComposing,
        metaKey: e.metaKey,
        ctrlKey: e.ctrlKey,
        altKey: e.altKey,
        shiftKey: e.shiftKey,
        targetTagName: target?.tagName ?? null,
        targetRole: target?.closest('[role]')?.getAttribute('role') ?? null,
        targetIsContentEditable: target?.isContentEditable ?? false,
      });

      if (!shouldSubmit) return;
      if (target?.closest('a, button, input, textarea, select, summary')) return;

      e.preventDefault();
      if (currentTargetRef.current) {
        onNavClickRef.current(currentTargetRef.current);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isCycling]);

  const isNewVariant = variant === 'new';
  const dockBgClass = isNewVariant ? 'bg-surface' : 'bg-surface-container-low';
  const fadeClass = isNewVariant
    ? 'from-surface to-transparent'
    : 'from-surface-container-low to-transparent';
  const innerWidthClass = 'w-full px-5 sm:px-8 pb-3 sm:pb-4 pt-2 flex flex-col items-center';
  const contentWidthClass = isNewVariant
    ? 'w-full max-w-[720px] flex flex-col gap-2.5'
    : 'w-full max-w-[720px] flex flex-col gap-2';
  const cardBgClass = isNewVariant
    ? 'bg-surface-container-low dark:bg-[#1e1b24]'
    : 'bg-surface dark:bg-[#231f2a]';

  const sendAriaLabel = hasUserText
    ? matchedLabel
      ? isSameSection
        ? `Already on ${matchedLabel}`
        : `Send and open ${matchedLabel}`
      : 'Send question'
    : canNavigateOnEmpty
      ? `Send prompt: ${currentPrompt.text}`
      : 'Ask about another section';

  const showAnimatedOverlay = isCycling && !hasInteracted && userInput.length === 0;
  const isHintAccent =
    (hasUserText && Boolean(matchedSection) && !isSameSection) ||
    (!hasUserText && isCycling && (hasInteracted || typerState.phase === 'ready'));

  return (
    <div
      className={`prompt-composer-dock sticky bottom-0 z-10 mt-auto w-full flex flex-col items-center shrink-0 ${dockBgClass}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 -top-6 h-6 bg-gradient-to-t ${fadeClass}`}
      />
      <div className={innerWidthClass}>
        <div className={contentWidthClass}>
          <div
            className={`rounded-[14px] ${cardBgClass} border px-4 py-3 sm:px-5 sm:py-3.5 flex flex-col transition-[border-color,box-shadow] duration-state-change ease-state-change focus-within:border-accent/65 dark:focus-within:border-[#9b74f7]/65 focus-within:ring-2 focus-within:ring-accent/15 ${
              isSendReady
                ? 'border-accent/45 dark:border-[#9b74f7]/45'
                : 'border-outline-variant dark:border-white/[0.12]'
            }`}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-3">
                <div className="relative min-w-0 flex-1 h-8 flex items-center">
                  {showAnimatedOverlay && (
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none select-none w-full truncate font-body text-[16px] leading-[1.45] transition-colors duration-state-change ease-state-change ${
                        typerState.phase === 'ready'
                          ? 'text-primary'
                          : 'text-on-surface/85 dark:text-on-surface-muted'
                      }`}
                    >
                      {typedText}
                      <span
                        className="hero-cursor inline-block w-[2px] h-[1.05em] bg-accent-text align-middle ml-0.5 -translate-y-[1px]"
                        aria-hidden="true"
                      />
                    </span>
                  )}

                  <input
                    ref={inputRef}
                    type="text"
                    value={userInput}
                    onPointerDown={() => setHasInteracted(true)}
                    onChange={(e) => {
                      setUserInput(e.target.value);
                      setHasInteracted(true);
                    }}
                    onFocus={() => {
                      if (!isAutoFocusingRef.current) {
                        setHasInteracted(true);
                      }
                    }}
                    onBlur={() => {
                      if (!hasUserText) {
                        setHasInteracted(false);
                      }
                    }}
                    placeholder={
                      isCycling
                        ? hasInteracted || !showAnimatedOverlay
                          ? currentPrompt.text
                          : ''
                        : staticPrompt
                    }
                    aria-label="Ask about Mark's portfolio"
                    autoComplete="off"
                    spellCheck={false}
                    className={`${
                      showAnimatedOverlay
                        ? 'absolute inset-0 bg-transparent text-transparent caret-transparent'
                        : 'relative w-full bg-transparent text-primary placeholder:text-on-surface-muted caret-accent-text'
                    } h-8 font-body text-[16px] leading-[1.45] border-0 p-0 focus:outline-none focus:ring-0`}
                  />
                </div>

                <button
                  type="submit"
                  onMouseEnter={() => setIsPromptHovered(true)}
                  onMouseLeave={() => setIsPromptHovered(false)}
                  aria-label={sendAriaLabel}
                  className={`w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0 cursor-pointer [-webkit-tap-highlight-color:transparent] transition-[background-color,color,box-shadow,transform] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
                    isNewVariant
                      ? 'focus-visible:ring-offset-surface-container-low dark:focus-visible:ring-offset-[#1e1b24]'
                      : 'focus-visible:ring-offset-surface dark:focus-visible:ring-offset-[#231f2a]'
                  } ${
                    isSendReady
                      ? `bg-accent text-on-accent ${isCycling ? 'kiro-send-ready' : ''} hover:bg-accent-hover active:scale-[0.94]`
                      : 'bg-surface-container dark:bg-white/[0.08] text-on-surface-muted hover:bg-accent hover:text-on-accent active:scale-[0.94]'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[18px] leading-none ${
                      isCycling && isSendReady && !hasInteracted ? 'kiro-arrow-ready' : ''
                    }`}
                    aria-hidden="true"
                  >
                    arrow_upward
                  </span>
                </button>
              </div>

              <span
                aria-live="polite"
                className={`h-4 truncate font-body text-[12px] leading-4 transition-colors duration-200 ease-out ${
                  isHintAccent
                    ? 'text-accent-text font-medium'
                    : 'text-on-surface-muted font-normal'
                }`}
              >
                {hintText}
              </span>
            </form>
          </div>

          {footerSlot}

          <p className="text-center font-body text-[12px] leading-[18px] text-on-surface-muted text-pretty">
            {KEEP_EXPLORING_CONTENT.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
