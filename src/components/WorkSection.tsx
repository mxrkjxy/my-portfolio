import { WORK_CONTENT } from '../data/portfolioData';

export function WorkSection() {
  return (
    <section
      id="my-work"
      className="scroll-mt-20 py-section-sm lg:py-section-lg border-b border-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-sm uppercase text-secondary">
            {WORK_CONTENT.kicker}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
            {WORK_CONTENT.heading}
          </h2>
          <p className="font-body text-body-lg text-on-surface-muted">{WORK_CONTENT.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          {WORK_CONTENT.projects.map((project) => (
            <article
              key={project.title}
              className="h-full bg-surface-card text-on-surface-card border border-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5"
            >
              <div className="flex flex-col gap-gutter-lg">
                {/* Header & Simulated Project Badge */}
                <header className="flex flex-col gap-gutter-sm">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <span
                      role="status"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-soft text-on-accent-soft border border-accent"
                    >
                      <span className="font-mono text-mono-sm uppercase">{project.badge}</span>
                    </span>
                    <span className="font-body text-label-sm text-on-surface-muted">
                      {project.indexLabel}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-md text-primary pt-gutter-xs">
                    {project.title}
                  </h3>
                  <p className="font-body text-body-sm text-secondary">{project.subtitle}</p>
                </header>

                {/* Description & Skills */}
                <div className="flex flex-col gap-gutter-md">
                  <p className="font-body text-body-md text-on-surface text-pretty">
                    {project.description}
                  </p>

                  <div className="flex flex-col gap-gutter-xs">
                    <h4 className="font-body text-label-md uppercase text-secondary">
                      {WORK_CONTENT.demonstratedSkillsLabel}
                    </h4>
                    <ul className="flex flex-col gap-gutter-xs text-on-surface-muted font-body text-body-sm">
                      {project.skills.map((skill) => (
                        <li key={skill} className="flex items-start gap-gutter-xs">
                          <span
                            className="material-symbols-outlined text-title-md text-accent shrink-0"
                            aria-hidden="true"
                          >
                            check_small
                          </span>
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <footer className="pt-gutter-md border-t border-outline-variant flex items-center justify-between">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-primary text-on-primary font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card"
                >
                  <span>{WORK_CONTENT.viewProjectLabel}</span>
                  <span
                    className="material-symbols-outlined text-title-md text-accent dark:text-on-primary"
                    aria-hidden="true"
                  >
                    open_in_new
                  </span>
                </a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
