import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  GraduationCap,
  LayoutGrid,
  Terminal,
} from 'lucide-react';
import {
  CORE_COMPETENCIES,
  CURRENTLY_LEARNING,
  EXPANDABLE_STACK_GROUPS,
  PRIMARY_STACK_GROUPS,
  WORKSPACE_TOOLS,
} from '../data/portfolio';

export function ToolsSection() {
  const [stackExpanded, setStackExpanded] = useState(false);

  return (
    <section
      id="tools"
      className="scroll-mt-20 py-section-sm lg:py-section-lg bg-surface-container border-b border-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-sm uppercase text-secondary">
            // Tools &amp; Platforms
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
            Digital tools I work with
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {/* Category 1: Workspace & Productivity */}
          <div className="h-full bg-surface-card border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-outline-variant">
              <LayoutGrid
                className="w-5 h-5 text-primary shrink-0"
                aria-hidden="true"
              />
              <h3 className="font-title text-title-md text-primary">
                Workspace &amp; Productivity
              </h3>
            </div>
            <div className="flex flex-col gap-gutter-md">
              {WORKSPACE_TOOLS.map((group) => (
                <div key={group.label} className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm uppercase text-secondary">
                    {group.label}
                  </span>
                  <div className="flex flex-wrap gap-gutter-sm">
                    {group.items.map((item) => (
                      <span
                        key={item.name}
                        className="px-3 py-1.5 rounded bg-surface-container text-on-surface-container font-body text-body-sm border border-outline-variant"
                      >
                        {item.name}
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
                <GraduationCap
                  className="w-5 h-5 text-secondary shrink-0"
                  aria-hidden="true"
                />
                <h3 className="font-title text-title-md text-primary">
                  Currently learning
                </h3>
              </div>
              <div className="flex flex-wrap gap-gutter-sm">
                {CURRENTLY_LEARNING.map((item) => (
                  <span
                    key={item.name}
                    className={
                      item.highlighted
                        ? 'px-3 py-1.5 rounded bg-accent-soft text-on-accent-soft font-body text-body-sm border border-accent'
                        : 'px-3 py-1.5 rounded bg-surface-container text-on-surface-container font-body text-body-sm border border-outline-variant'
                    }
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
            <p className="font-body text-body-sm text-on-surface-muted pt-gutter-sm border-t border-outline-variant">
              Self-learning bookkeeping and QuickBooks Online alongside my
              software development career. I am not advertising professional
              bookkeeping or bank reconciliation services yet.
            </p>
          </div>
        </div>

        {/* Full-Width Software Engineering Stack */}
        <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md pb-gutter-sm border-b border-outline-variant">
            <div className="flex items-center gap-gutter-sm">
              <Terminal
                className="w-5 h-5 text-primary shrink-0"
                aria-hidden="true"
              />
              <h3 className="font-title text-title-md text-primary">
                Software engineering stack
              </h3>
            </div>
            <span className="font-mono text-mono-sm text-secondary hidden sm:inline tabular-nums">
              5+ yrs web development
            </span>
          </div>

          <div className="flex flex-col gap-gutter-sm pb-gutter-sm border-b border-outline-variant">
            <h4 className="font-mono text-mono-sm uppercase text-secondary">
              Core competencies
            </h4>
            <div className="flex flex-wrap gap-gutter-sm">
              {CORE_COMPETENCIES.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded bg-surface-container text-on-surface-container font-body text-body-sm border border-outline-variant"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-lg gap-y-gutter-md">
            {PRIMARY_STACK_GROUPS.map((group) => (
              <div key={group.label} className="flex flex-col gap-gutter-sm">
                <h4 className="font-mono text-mono-sm uppercase text-secondary">
                  {group.label}
                </h4>
                <div className="flex flex-wrap gap-gutter-sm">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      className="px-3 py-1.5 rounded bg-surface-container text-on-surface-container font-body text-body-sm border border-outline-variant"
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {stackExpanded && (
              <div id="eng-stack-more" className="contents">
                {EXPANDABLE_STACK_GROUPS.map((group) => (
                  <div key={group.label} className="flex flex-col gap-gutter-sm">
                    <h4 className="font-mono text-mono-sm uppercase text-secondary">
                      {group.label}
                    </h4>
                    <div className="flex flex-wrap gap-gutter-sm">
                      {group.items.map((item) => (
                        <span
                          key={item.name}
                          className="px-3 py-1.5 rounded bg-surface-container text-on-surface-container font-body text-body-sm border border-outline-variant"
                        >
                          {item.name}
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
            aria-expanded={stackExpanded}
            aria-controls="eng-stack-more"
            onClick={() => setStackExpanded((prev) => !prev)}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded border border-outline-variant bg-surface-card text-primary font-body text-label-lg transition-colors duration-150 ease-state-change hover:bg-surface-container cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent"
          >
            <span>
              {stackExpanded
                ? 'Show less'
                : `Show full stack (${EXPANDABLE_STACK_GROUPS.length} more)`}
            </span>
            {stackExpanded ? (
              <ChevronUp
                className="w-[18px] h-[18px] pointer-events-none"
                aria-hidden="true"
              />
            ) : (
              <ChevronDown
                className="w-[18px] h-[18px] pointer-events-none"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
