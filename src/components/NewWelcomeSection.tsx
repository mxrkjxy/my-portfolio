import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import {
  KEEP_EXPLORING_CONTENT,
  NAV_ITEMS,
  NEW_PAGE_CONTENT,
  SITE_META,
  type NavSectionKey,
} from '../data/portfolioData';
import {
  getDelayForPhase,
  matchPromptToSection,
  shouldSubmitPromptOnKeyDown,
  stepPromptTyper,
  type PromptTyperState,
} from '../utils/promptTyper';
import { KiroSparkleIcon } from './KiroSparkleIcon';

interface NewWelcomeSectionProps {
  onNavClick: (section: NavSectionKey, subAnchor?: string | null) => void;
}

export function NewWelcomeSection({ onNavClick }: NewWelcomeSectionProps) {
  const [activeTabId, setActiveTabId] = useState<'overview' | 'focus'>('overview');
  const [isPromptHovered, setIsPromptHovered] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [showUnmatchedHint, setShowUnmatchedHint] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const promptTexts = useMemo(
    () => NEW_PAGE_CONTENT.prompts.map((item) => item.text),
    []
  );

  const hasUserText = userInput.trim().length > 0;
  const shouldPauseTyper = isPromptHovered || isInputFocused || hasUserText;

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

  const currentPrompt =
    NEW_PAGE_CONTENT.prompts[typerState.promptIndex % NEW_PAGE_CONTENT.prompts.length];
  const typedText = currentPrompt.text.slice(0, typerState.charIndex);
  const matchedSection = hasUserText ? matchPromptToSection(userInput) : null;
  const matchedLabel = matchedSection
    ? NAV_ITEMS.find((item) => item.id === matchedSection)?.label ?? matchedSection
    : null;
  const isSendReady = hasUserText
    ? Boolean(matchedSection)
    : isInputFocused || typerState.phase === 'ready';

  const currentTarget = hasUserText ? matchedSection : currentPrompt.target;

  const hintText = hasUserText
    ? matchedLabel
      ? `Press Enter or send to open ${matchedLabel}`
      : 'No live AI here — try experience, services, tech stack, projects, or contact'
    : isInputFocused
      ? 'Type a topic or press Enter to open this section'
      : NEW_PAGE_CONTENT.sendHintLabel;
  const showHint =
    (hasUserText && (Boolean(matchedSection) || showUnmatchedHint || isInputFocused)) ||
    isInputFocused ||
    typerState.phase === 'ready';

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (hasUserText) {
      if (matchedSection) {
        setShowUnmatchedHint(false);
        onNavClick(matchedSection);
      } else {
        setShowUnmatchedHint(true);
        inputRef.current?.focus();
      }
      return;
    }
    onNavClick(currentPrompt.target);
  };

  const currentTargetRef = useRef<NavSectionKey | null>(currentTarget);
  currentTargetRef.current = currentTarget;
  const onNavClickRef = useRef(onNavClick);
  onNavClickRef.current = onNavClick;

  useEffect(() => {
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
      // Also skip if the focus is inside another interactive ancestor (e.g. icon inside button/link)
      if (target?.closest('a, button, input, textarea, select, summary')) return;

      e.preventDefault();
      if (currentTargetRef.current) {
        onNavClickRef.current(currentTargetRef.current);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const activeTab =
    NEW_PAGE_CONTENT.tabs.find((tab) => tab.id === activeTabId) ?? NEW_PAGE_CONTENT.tabs[0];

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const delta = e.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + delta + NEW_PAGE_CONTENT.tabs.length) % NEW_PAGE_CONTENT.tabs.length;
    const nextTab = NEW_PAGE_CONTENT.tabs[nextIndex];
    setActiveTabId(nextTab.id);
    const nextBtn = document.getElementById(`new-tab-${nextTab.id}`);
    nextBtn?.focus();
  };

  return (
    <section
      id="new"
      aria-label="Welcome"
      className="flex-1 flex flex-col items-center"
    >
      <div className="w-full flex-1 flex flex-col items-center justify-center px-5 sm:px-8 pt-3 sm:pt-4 pb-5 sm:pb-6">
        <div className="w-full max-w-[560px] flex flex-col gap-5 sm:gap-6">
          {/* Centered Sparkle & Gradient Greeting */}
        <div className="flex flex-col items-center text-center gap-2">
          <KiroSparkleIcon className="w-7 h-7 sm:w-8 sm:h-8 text-accent-text mb-0.5" />
          <h1 className="font-display text-[38px] leading-[1.08] sm:text-[48px] font-semibold tracking-tight bg-gradient-to-r from-[#5b21b6] via-[#7c3aed] to-[#9333ea] dark:from-[#b49dff] dark:via-[#c4a1ff] dark:to-[#93a8ff] bg-clip-text text-transparent">
            {NEW_PAGE_CONTENT.heading}
          </h1>
          <p className="font-body text-body-md sm:text-title-md text-on-surface-muted font-normal">
            {NEW_PAGE_CONTENT.subtitle}
          </p>
        </div>

        {/* Side-by-side interactive mode cards */}
        <div
          role="tablist"
          aria-label="Portfolio overview modes"
          className="grid grid-cols-2 gap-2.5 sm:gap-3.5"
        >
          {NEW_PAGE_CONTENT.tabs.map((tab, index) => {
            const isSelected = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                id={`new-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`new-panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTabId(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`group text-left rounded-[12px] border p-3.5 sm:p-5 flex flex-col gap-2 sm:gap-2.5 [-webkit-tap-highlight-color:transparent] transition-[background-color,border-color,color] duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                  isSelected
                    ? 'bg-accent-soft/75 dark:bg-[#2a1c44]/85 border-accent dark:border-[#9b74f7]'
                    : 'bg-surface-container-low/70 dark:bg-[#1c1922]/75 border-outline-variant dark:border-white/[0.12] hover:border-outline dark:hover:border-white/[0.24]'
                }`}
              >
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span
                    className={`material-symbols-outlined text-[18px] leading-none shrink-0 transition-colors ${
                      isSelected
                        ? 'text-accent-text'
                        : 'text-on-surface-muted group-hover:text-primary'
                    }`}
                    aria-hidden="true"
                  >
                    {tab.icon}
                  </span>
                  <span
                    className={`font-title text-body-md sm:text-title-md font-semibold leading-tight transition-colors ${
                      isSelected
                        ? 'text-accent-text'
                        : 'text-primary/90 group-hover:text-primary'
                    }`}
                  >
                    {tab.label}
                  </span>
                </div>
                <p
                  className={`font-body text-body-sm sm:text-[14px] sm:leading-[1.48] text-pretty transition-colors ${
                    isSelected
                      ? 'text-on-accent-soft/95 dark:text-on-surface/90'
                      : 'text-on-surface-muted'
                  }`}
                >
                  {tab.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Left-bordered details panel synced to the active card */}
        <div
          id={`new-panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`new-tab-${activeTab.id}`}
          className="ml-1.5 sm:ml-2 border-l-2 border-accent dark:border-[#9b74f7] pl-4 sm:pl-5 py-0.5 min-h-[124px] flex flex-col justify-center gap-2.5"
        >
          <p className="font-body text-body-sm sm:text-[14px] font-medium text-primary">
            {activeTab.panelHeading}
          </p>

          {activeTab.bullets && (
            <ul className="space-y-1.5 font-body text-body-sm sm:text-[14px] leading-[1.5] text-on-surface/90 dark:text-on-surface-muted">
              {activeTab.bullets.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-[0.5em] w-1 h-1 rounded-full bg-on-surface-muted shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {activeTab.links && (
            <ul className="space-y-1.5 font-body text-body-sm sm:text-[14px] leading-[1.5]">
              {activeTab.links.map((area) => {
                const anchorId = area.href.replace(/^#/, '');
                return (
                  <li key={area.label} className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="w-1 h-1 rounded-full bg-accent-text shrink-0"
                    />
                    <a
                      href={area.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavClick(area.navSection, anchorId);
                      }}
                      className="text-on-surface hover:text-accent-text border-b border-dotted border-outline hover:border-accent-text pb-px transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-[2px]"
                    >
                      {area.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        </div>
      </div>

      {/* Sticky bottom composer dock with out-of-flow top fade */}
      <div className="sticky bottom-0 z-10 mt-auto w-full flex flex-col items-center shrink-0 bg-surface">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-6 h-6 bg-gradient-to-t from-surface to-transparent"
        />
        <div className="w-full px-5 sm:px-8 pb-3 sm:pb-5 pt-2 flex flex-col items-center">
          <div className="w-full max-w-[560px] flex flex-col gap-2.5 sm:gap-3">
            {/* Composer-style editable prompt box — only Send button or Enter submits */}
            <div
              className={`rounded-[14px] bg-surface-container-low dark:bg-[#1e1b24] border px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col gap-3 transition-[border-color,box-shadow] duration-state-change ease-state-change focus-within:border-accent/65 dark:focus-within:border-[#9b74f7]/65 focus-within:ring-2 focus-within:ring-accent/15 ${
                isSendReady
                  ? 'border-accent/45 dark:border-[#9b74f7]/45'
                  : 'border-outline-variant dark:border-white/[0.12]'
              }`}
            >
          <form onSubmit={handleSubmit} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-3">
              <div className="relative min-w-0 flex-1 min-h-[28px] flex items-center">
                {!isInputFocused && userInput.length === 0 && (
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none select-none w-full truncate font-body text-body-md leading-[1.45] transition-colors duration-state-change ease-state-change ${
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
                  onChange={(e) => {
                    setUserInput(e.target.value);
                    setShowUnmatchedHint(false);
                  }}
                  onFocus={() => setIsInputFocused(true)}
                  onBlur={() => setIsInputFocused(false)}
                  placeholder={isInputFocused ? currentPrompt.text : ''}
                  aria-label="Ask about Mark's portfolio"
                  autoComplete="off"
                  spellCheck={false}
                  className={`${
                    !isInputFocused && userInput.length === 0
                      ? 'absolute inset-0 bg-transparent text-transparent caret-accent-text'
                      : 'relative w-full bg-transparent text-primary placeholder:text-on-surface-muted/85'
                  } h-7 font-body text-body-md leading-[1.45] border-0 p-0 focus:outline-none focus:ring-0`}
                />
              </div>

              <button
                type="submit"
                onMouseEnter={() => setIsPromptHovered(true)}
                onMouseLeave={() => setIsPromptHovered(false)}
                aria-label={
                  hasUserText
                    ? matchedLabel
                      ? `Send and open ${matchedLabel}`
                      : 'Send question'
                    : `Send prompt: ${currentPrompt.text}`
                }
                className={`w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0 cursor-pointer [-webkit-tap-highlight-color:transparent] transition-[background-color,color,box-shadow,transform] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container-low dark:focus-visible:ring-offset-[#1e1b24] ${
                  isSendReady
                    ? 'bg-accent text-on-accent kiro-send-ready hover:bg-accent-hover active:scale-[0.94]'
                    : 'bg-surface-container dark:bg-white/[0.08] text-on-surface-muted hover:bg-accent hover:text-on-accent active:scale-[0.94]'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[18px] leading-none ${
                    isSendReady && !isInputFocused ? 'kiro-arrow-ready' : ''
                  }`}
                  aria-hidden="true"
                >
                  arrow_upward
                </span>
              </button>
            </div>

            <span
              aria-live="polite"
              className={`min-h-[16px] font-body text-[12px] leading-4 transition-opacity duration-200 ease-out ${
                hasUserText && !matchedSection
                  ? 'text-on-surface-muted font-normal'
                  : 'text-accent-text font-medium'
              } ${showHint ? 'opacity-100' : 'opacity-0'}`}
            >
              {hintText}
            </span>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={NEW_PAGE_CONTENT.primaryCtaHref}
                onClick={(e) => {
                  e.preventDefault();
                  onNavClick('contact');
                }}
                className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-[10px] bg-accent text-on-accent font-body text-body-sm font-medium [-webkit-tap-highlight-color:transparent] transition-[background-color,color,transform] duration-state-change ease-state-change motion-reduce:transition-none hover:bg-accent-hover hover:text-white active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap shrink-0"
              >
                {NEW_PAGE_CONTENT.primaryCtaLabel}
              </a>
              <a
                href={SITE_META.resumeUrl}
                download={SITE_META.resumeFilename}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-surface-container-low dark:bg-[#141118] border border-outline dark:border-white/[0.16] text-primary font-body text-body-sm font-medium [-webkit-tap-highlight-color:transparent] transition-[background-color,border-color,color,transform] duration-state-change ease-state-change motion-reduce:transition-none hover:bg-surface-container dark:hover:bg-white/[0.07] dark:hover:border-white/[0.26] active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[15px] leading-none" aria-hidden="true">
                  download
                </span>
                <span>{NEW_PAGE_CONTENT.secondaryCtaLabel}</span>
              </a>
            </div>

            <div
              className="flex items-center gap-1 text-on-surface-muted font-body text-[12.5px] leading-none"
              title={NEW_PAGE_CONTENT.locationNote}
            >
              <span
                className="material-symbols-outlined text-[14px] leading-none text-accent-text shrink-0"
                aria-hidden="true"
              >
                location_on
              </span>
              <span className="whitespace-nowrap">{NEW_PAGE_CONTENT.locationShort}</span>
            </div>
          </div>
            </div>

            <p className="text-center font-body text-[12px] leading-[18px] text-on-surface-muted text-pretty">
              {KEEP_EXPLORING_CONTENT.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
