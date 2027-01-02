import { useState, type KeyboardEvent } from 'react';
import {
  CONTACT_INFO,
  NEW_PAGE_CONTENT,
  SITE_META,
  type NavSectionKey,
} from '../data/portfolioData';
import { KiroSparkleIcon } from './KiroSparkleIcon';

interface NewWelcomeSectionProps {
  onNavClick: (section: NavSectionKey, subAnchor?: string | null) => void;
}

export function NewWelcomeSection({ onNavClick }: NewWelcomeSectionProps) {
  const [activeTabId, setActiveTabId] = useState<'overview' | 'focus'>('overview');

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
      <div className="w-full flex-1 flex flex-col items-center px-5 sm:px-8 pt-3 sm:pt-4 pb-5 sm:pb-6">
        <div className="w-full max-w-[720px] my-auto flex flex-col gap-5 sm:gap-6">
          {/* Centered Sparkle, Gradient Greeting, Stacked Role & Location, and WCAG-accessible Actions */}
          <div className="flex flex-col items-center text-center">
            <KiroSparkleIcon className="w-7 h-7 sm:w-8 sm:h-8 text-accent-text mb-1.5" />
            <h1 className="font-display text-[38px] leading-[1.08] sm:text-[48px] font-semibold tracking-tight bg-gradient-to-r from-[#5b21b6] via-[#7c3aed] to-[#9333ea] dark:from-[#b49dff] dark:via-[#c4a1ff] dark:to-[#93a8ff] bg-clip-text text-transparent">
              {NEW_PAGE_CONTENT.heading}
            </h1>
            <p className="mt-2 font-body text-body-md sm:text-title-md text-on-surface-muted font-normal">
              {NEW_PAGE_CONTENT.subtitle}
            </p>
            <p
              className="mt-1.5 inline-flex items-center justify-center gap-1.5 font-body text-[13.5px] sm:text-[14px] leading-5 text-on-surface-muted"
              title={NEW_PAGE_CONTENT.locationNote}
            >
              <span
                className="material-symbols-outlined text-[15px] leading-none text-accent-text shrink-0"
                aria-hidden="true"
              >
                location_on
              </span>
              <span className="inline-flex items-center">
                <span>{CONTACT_INFO.location}</span>
                <span
                  aria-hidden="true"
                  className="mx-1.5 w-[3px] h-[3px] rounded-full bg-on-surface-muted/80 shrink-0"
                />
                <span>{SITE_META.workSetup}</span>
              </span>
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
              <a
                href={NEW_PAGE_CONTENT.primaryCtaHref}
                onClick={(e) => {
                  e.preventDefault();
                  onNavClick('contact');
                }}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-[10px] bg-accent text-on-accent font-body text-[14px] leading-5 font-medium [-webkit-tap-highlight-color:transparent] transition-[background-color,color,transform] duration-state-change ease-state-change motion-reduce:transition-none hover:bg-accent-hover hover:text-white active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0"
              >
                {NEW_PAGE_CONTENT.primaryCtaLabel}
              </a>
              <a
                href={SITE_META.resumeUrl}
                download={SITE_META.resumeFilename}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[10px] bg-surface-container-low dark:bg-[#141118] border border-[#8b8299] dark:border-[#786f87] text-primary font-body text-[14px] leading-5 font-medium [-webkit-tap-highlight-color:transparent] transition-[background-color,border-color,color,transform] duration-state-change ease-state-change motion-reduce:transition-none hover:bg-surface-container dark:hover:bg-white/[0.08] hover:border-accent-hover dark:hover:border-accent-text active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[16px] leading-none" aria-hidden="true">
                  download
                </span>
                <span>
                  {NEW_PAGE_CONTENT.secondaryCtaLabel}
                  <span className="sr-only"> (PDF)</span>
                </span>
              </a>
            </div>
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

          {/* Left-bordered details panel synced to the active card (stacked in one grid cell to prevent height/position shifts) */}
          <div className="ml-1.5 sm:ml-2 border-l-2 border-accent dark:border-[#9b74f7] pl-4 sm:pl-5 py-0.5 grid">
            {NEW_PAGE_CONTENT.tabs.map((tab) => {
              const isSelected = tab.id === activeTabId;
              return (
                <div
                  key={tab.id}
                  id={`new-panel-${tab.id}`}
                  role={isSelected ? 'tabpanel' : undefined}
                  aria-labelledby={isSelected ? `new-tab-${tab.id}` : undefined}
                  aria-hidden={!isSelected}
                  className={`col-start-1 row-start-1 flex flex-col justify-start gap-2.5 ${
                    isSelected ? '' : 'invisible pointer-events-none select-none'
                  }`}
                >
                  <p className="font-body text-body-sm sm:text-[14px] font-medium text-primary">
                    {tab.panelHeading}
                  </p>

                  {tab.bullets && (
                    <ul className="space-y-1.5 font-body text-body-sm sm:text-[14px] leading-[1.5] text-on-surface/90 dark:text-on-surface-muted">
                      {tab.bullets.map((item) => (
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

                  {tab.links && (
                    <ul className="space-y-1.5 font-body text-body-sm sm:text-[14px] leading-[1.5]">
                      {tab.links.map((area) => {
                        const anchorId = area.href.replace(/^#/, '');
                        return (
                          <li key={area.label} className="flex items-center gap-2.5">
                            <span
                              aria-hidden="true"
                              className="w-1 h-1 rounded-full bg-accent-text shrink-0"
                            />
                            <a
                              href={area.href}
                              tabIndex={isSelected ? undefined : -1}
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
