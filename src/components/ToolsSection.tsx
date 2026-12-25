import { useState } from 'react';
import {
  CORE_COMPETENCIES,
  CURRENTLY_LEARNING_ITEMS,
  EXPANDABLE_STACK_CATEGORIES,
  PRIMARY_STACK_CATEGORIES,
  WORKSPACE_TOOL_GROUPS,
} from '../data/portfolio';

export function ToolsSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="tools"
      className="scroll-mt-20 py-section-sm lg:py-section-lg bg-surface-container dark:bg-dark-surface-container border-b border-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-sm uppercase text-secondary dark:text-dark-secondary">
            // Tools &amp; Platforms
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary dark:text-dark-primary text-balance">
            Digital tools I work with
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {/* Category 1: Workspace & Productivity */}
          <div className="h-full bg-surface-card dark:bg-dark-surface-card border border-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-outline-variant dark:border-dark-outline-variant">
              <span
                className="material-symbols-outlined text-title-lg text-primary dark:text-dark-primary"
                aria-hidden="true"
              >
                workspaces
              </span>
              <h3 className="font-title text-title-md text-primary dark:text-dark-primary">
                Workspace &amp; Productivity
              </h3>
            </div>

            <div className="flex flex-col gap-gutter-md">
              {WORKSPACE_TOOL_GROUPS.map((group) => (
                <div key={group.label} className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm uppercase text-secondary dark:text-dark-secondary">
                    {group.label}
                  </span>
                  <div className="flex flex-wrap gap-gutter-sm">
                    {group.items.map((tool) => (
                      <span
                        key={tool.name}
                        className="px-3 py-1.5 rounded bg-surface-container dark:bg-dark-surface-container text-on-surface-container dark:text-dark-on-surface-container font-body text-body-sm border border-outline-variant dark:border-dark-outline-variant"
                      >
                        {tool.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Category 2: Currently learning */}
          <div className="h-full bg-surface-card dark:bg-dark-surface-card border border-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-outline-variant dark:border-dark-outline-variant">
                <span
                  className="material-symbols-outlined text-title-lg text-secondary dark:text-dark-secondary"
                  aria-hidden="true"
                >
                  school
                </span>
                <h3 className="font-title text-title-md text-primary dark:text-dark-primary">
                  Currently learning
                </h3>
              </div>

              <div className="flex flex-wrap gap-gutter-sm">
                {CURRENTLY_LEARNING_ITEMS.map((item) => (
                  <span
                    key={item.name}
                    className={
                      item.accent
                        ? 'px-3 py-1.5 rounded bg-accent-soft dark:bg-dark-accent-soft text-on-accent-soft dark:text-dark-on-accent-soft font-body text-body-sm border border-accent'
                        : 'px-3 py-1.5 rounded bg-surface-container dark:bg-dark-surface-container text-on-surface-container dark:text-dark-on-surface-container font-body text-body-sm border border-outline-variant dark:border-dark-outline-variant'
                    }
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </div>

            <p className="font-body text-body-sm text-on-surface-muted dark:text-dark-on-surface-muted pt-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant">
              Self-learning bookkeeping and QuickBooks Online alongside my software
              development career. I am not advertising professional bookkeeping or
              bank reconciliation services yet.
            </p>
          </div>
        </div>

        {/* Full-Width Software Engineering Stack */}
        <div className="bg-surface-card dark:bg-dark-surface-card border border-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md pb-gutter-sm border-b border-outline-variant dark:border-dark-outline-variant">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-primary dark:text-dark-primary"
                aria-hidden="true"
              >
                terminal
              </span>
              <h3 className="font-title text-title-md text-primary dark:text-dark-primary">
                Software engineering stack
              </h3>
            </div>
            <span className="font-mono text-mono-sm text-secondary dark:text-dark-secondary hidden sm:inline">
              5+ yrs web development
            </span>
          </div>

          <div className="flex flex-col gap-gutter-sm pb-gutter-sm border-b border-outline-variant dark:border-dark-outline-variant">
            <h4 className="font-mono text-mono-sm uppercase text-secondary dark:text-dark-secondary">
              Core competencies
            </h4>
            <div className="flex flex-wrap gap-gutter-sm">
              {CORE_COMPETENCIES.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded bg-surface-container dark:bg-dark-surface-container text-on-surface-container dark:text-dark-on-surface-container font-body text-body-sm border border-outline-variant dark:border-dark-outline-variant"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-lg gap-y-gutter-md">
            {PRIMARY_STACK_CATEGORIES.map((category) => (
              <div key={category.title} className="flex flex-col gap-gutter-sm">
                <h4 className="font-mono text-mono-sm uppercase text-secondary dark:text-dark-secondary">
                  {category.title}
                </h4>
                <div className="flex flex-wrap gap-gutter-sm">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded bg-surface-container dark:bg-dark-surface-container text-on-surface-container dark:text-dark-on-surface-container font-body text-body-sm border border-outline-variant dark:border-dark-outline-variant"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {expanded && (
              <div id="eng-stack-more" className="contents">
                {EXPANDABLE_STACK_CATEGORIES.map((category) => (
                  <div key={category.title} className="flex flex-col gap-gutter-sm">
                    <h4 className="font-mono text-mono-sm uppercase text-secondary dark:text-dark-secondary">
                      {category.title}
                    </h4>
                    <div className="flex flex-wrap gap-gutter-sm">
                      {category.items.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1.5 rounded bg-surface-container dark:bg-dark-surface-container text-on-surface-container dark:text-dark-on-surface-container font-body text-body-sm border border-outline-variant dark:border-dark-outline-variant"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="eng-stack-more"
            onClick={() => setExpanded((prev) => !prev)}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-card dark:bg-dark-surface-card text-primary dark:text-dark-primary font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent cursor-pointer"
          >
            <span>
              {expanded ? 'Show less' : 'Show full stack (6 more)'}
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
