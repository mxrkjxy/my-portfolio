import { GraduationCap, LayoutGrid, Terminal } from 'lucide-react';
import {
  CORE_COMPETENCIES,
  ENGINEERING_STACK_GROUPS,
  LEARNING_ITEMS,
  WORKSPACE_TOOLS,
} from '../data/portfolioData';

export function ToolsSection() {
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
              <LayoutGrid
                className="w-5 h-5 text-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              />
              <h3 className="font-title text-title-md text-primary dark:text-dark-primary">
                Workspace &amp; Productivity
              </h3>
            </div>
            <div className="flex flex-col gap-gutter-md">
              {WORKSPACE_TOOLS.map((group) => (
                <div key={group.label} className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm uppercase text-secondary dark:text-dark-secondary">
                    {group.label}
                  </span>
                  <div className="flex flex-wrap gap-gutter-sm">
                    {group.items.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1.5 rounded bg-surface-container dark:bg-dark-surface-container text-on-surface-container dark:text-dark-on-surface-container font-body text-body-sm border border-outline-variant dark:border-dark-outline-variant"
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
          <div className="h-full bg-surface-card dark:bg-dark-surface-card border border-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-outline-variant dark:border-dark-outline-variant">
                <GraduationCap
                  className="w-5 h-5 text-secondary dark:text-dark-secondary shrink-0"
                  aria-hidden="true"
                />
                <h3 className="font-title text-title-md text-primary dark:text-dark-primary">
                  Currently learning
                </h3>
              </div>
              <div className="flex flex-wrap gap-gutter-sm">
                {LEARNING_ITEMS.map((item) => (
                  <span
                    key={item.label}
                    className={
                      item.highlighted
                        ? 'px-3 py-1.5 rounded bg-accent-soft dark:bg-dark-accent-soft text-on-accent-soft dark:text-dark-on-accent-soft font-body text-body-sm border border-accent'
                        : 'px-3 py-1.5 rounded bg-surface-container dark:bg-dark-surface-container text-on-surface-container dark:text-dark-on-surface-container font-body text-body-sm border border-outline-variant dark:border-dark-outline-variant'
                    }
                  >
                    {item.label}
                  </span>
                ))}
              </div>
            </div>
            <p className="font-body text-body-sm text-on-surface-muted dark:text-dark-on-surface-muted pt-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant">
              Self-learning bookkeeping and QuickBooks Online alongside my software development
              career. I am not advertising professional bookkeeping or bank reconciliation services
              yet.
            </p>
          </div>
        </div>

        {/* Full-Width Software Engineering Stack */}
        <div className="bg-surface-card dark:bg-dark-surface-card border border-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md pb-gutter-sm border-b border-outline-variant dark:border-dark-outline-variant">
            <div className="flex items-center gap-gutter-sm">
              <Terminal
                className="w-5 h-5 text-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              />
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
            {ENGINEERING_STACK_GROUPS.map((group) => (
              <div key={group.label} className="flex flex-col gap-gutter-sm">
                <h4 className="font-mono text-mono-sm uppercase text-secondary dark:text-dark-secondary">
                  {group.label}
                </h4>
                <div className="flex flex-wrap gap-gutter-sm">
                  {group.items.map((item) => (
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
        </div>
      </div>
    </section>
  );
}
