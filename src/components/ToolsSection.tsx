import { useEffect, useRef, useState } from 'react';
import { TOOLS_CONTENT } from '../data/portfolioData';

export function ToolsSection() {
  const [expanded, setExpanded] = useState(false);
  const [renderMore, setRenderMore] = useState(false);
  const [visibleMore, setVisibleMore] = useState(false);
  const collapseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (collapseTimerRef.current !== null) {
        window.clearTimeout(collapseTimerRef.current);
      }
    };
  }, []);

  const handleToggleStack = () => {
    const nextExpanded = !expanded;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setExpanded(nextExpanded);

    if (collapseTimerRef.current !== null) {
      window.clearTimeout(collapseTimerRef.current);
      collapseTimerRef.current = null;
    }

    if (nextExpanded) {
      setRenderMore(true);
      if (reducedMotion) {
        setVisibleMore(true);
      } else {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setVisibleMore(true);
          });
        });
      }
    } else {
      setVisibleMore(false);
      if (reducedMotion) {
        setRenderMore(false);
      } else {
        collapseTimerRef.current = window.setTimeout(() => {
          setRenderMore(false);
          collapseTimerRef.current = null;
        }, 240);
      }
    }
  };

  return (
    <section
      id="tools"
      className="scroll-mt-20 py-section-sm lg:py-section-lg bg-surface-container border-b border-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-sm uppercase text-secondary">
            {TOOLS_CONTENT.kicker}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
            {TOOLS_CONTENT.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {/* Category 1: Workspace & Productivity */}
          <div className="h-full bg-surface-card border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-outline-variant">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                workspaces
              </span>
              <h3 className="font-title text-title-md text-primary">
                {TOOLS_CONTENT.workspaceHeading}
              </h3>
            </div>
            <div className="flex flex-col gap-gutter-md">
              {TOOLS_CONTENT.workspaceGroups.map((group) => (
                <div key={group.label} className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm uppercase text-secondary">
                    {group.label}
                  </span>
                  <div className="flex flex-wrap gap-gutter-sm">
                    {group.items.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1.5 rounded bg-surface-container text-on-surface-container font-body text-body-sm border border-outline-variant"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Category 2: Currently learning */}
          <div className="h-full bg-surface-card border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-outline-variant">
                <span
                  className="material-symbols-outlined text-title-lg text-secondary"
                  aria-hidden="true"
                >
                  school
                </span>
                <h3 className="font-title text-title-md text-primary">
                  {TOOLS_CONTENT.learningHeading}
                </h3>
              </div>
              <div className="flex flex-wrap gap-gutter-sm">
                {TOOLS_CONTENT.learningItems.map((item) => (
                  <span
                    key={item.label}
                    className={`px-3 py-1.5 rounded font-body text-body-sm border ${
                      item.highlighted
                        ? 'bg-accent-soft text-on-accent-soft border-accent'
                        : 'bg-surface-container text-on-surface-container border-outline-variant'
                    }`}
                  >
                    {item.label}
                  </span>
                ))}
              </div>
            </div>
            <p className="font-body text-body-sm text-on-surface-muted pt-gutter-sm border-t border-outline-variant">
              {TOOLS_CONTENT.learningNote}
            </p>
          </div>
        </div>

        {/* Full-Width Software Engineering Stack */}
        <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md pb-gutter-sm border-b border-outline-variant">
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">
                terminal
              </span>
              <h3 className="font-title text-title-md text-primary">
                {TOOLS_CONTENT.stackHeading}
              </h3>
            </div>
            <span className="font-mono text-mono-sm text-secondary hidden sm:inline">
              {TOOLS_CONTENT.stackExperienceLabel}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-sm pb-gutter-sm border-b border-outline-variant">
            <h4 className="font-mono text-mono-sm uppercase text-secondary">
              {TOOLS_CONTENT.coreCompetenciesLabel}
            </h4>
            <div className="flex flex-wrap gap-gutter-sm">
              {TOOLS_CONTENT.coreCompetencies.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded bg-surface-container text-on-surface-container font-body text-body-sm border border-outline-variant"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-lg gap-y-gutter-md">
              {TOOLS_CONTENT.primaryStackGroups.map((group) => (
                <div key={group.label} className="flex flex-col gap-gutter-sm">
                  <h4 className="font-mono text-mono-sm uppercase text-secondary">{group.label}</h4>
                  <div className="flex flex-wrap gap-gutter-sm">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 rounded bg-surface-container text-on-surface-container font-body text-body-sm border border-outline-variant"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              {renderMore &&
                TOOLS_CONTENT.expandableStackGroups.map((group) => (
                  <div
                    key={group.label}
                    className={`eng-stack-item flex flex-col gap-gutter-sm ${
                      visibleMore ? 'is-visible' : ''
                    }`}
                  >
                    <h4 className="font-mono text-mono-sm uppercase text-secondary">
                      {group.label}
                    </h4>
                    <div className="flex flex-wrap gap-gutter-sm">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1.5 rounded bg-surface-container text-on-surface-container font-body text-body-sm border border-outline-variant"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
            </div>

            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-surface-card via-surface-card/80 to-transparent transition-opacity duration-300 ease-out ${
                expanded ? 'opacity-0' : 'opacity-100'
              }`}
            />
          </div>

          <button
            id="eng-stack-toggle"
            type="button"
            onClick={handleToggleStack}
            aria-expanded={expanded}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded border border-outline-variant bg-surface-card text-primary font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent cursor-pointer"
          >
            <span>
              {expanded
                ? TOOLS_CONTENT.showLessLabel
                : TOOLS_CONTENT.getShowMoreLabel(TOOLS_CONTENT.expandableStackGroups.length)}
            </span>
            <span
              className="material-symbols-outlined text-title-md pointer-events-none"
              aria-hidden="true"
            >
              {expanded ? 'expand_less' : 'expand_more'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
