import {
  OPS_ADMIN_SERVICES,
  WEB_DEV_SERVICES,
  type ServiceCardItem,
} from '../data/portfolio';

function ServiceCard({ item }: { item: ServiceCardItem }) {
  return (
    <article className="h-full bg-surface-card dark:bg-dark-surface-card text-on-surface-card dark:text-dark-on-surface-card border border-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
      <header className="flex items-start gap-gutter-md">
        <div className="w-11 h-11 rounded bg-accent-soft dark:bg-dark-accent-soft text-on-accent-soft dark:text-dark-on-accent-soft flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            {item.icon}
          </span>
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <h4 className="font-title text-title-lg text-primary dark:text-dark-primary">
            {item.title}
          </h4>
        </div>
      </header>
      <ul className="flex flex-col gap-gutter-sm text-on-surface dark:text-dark-on-surface font-body text-body-md">
        {item.points.map((point) => (
          <li key={point} className="flex items-start gap-gutter-sm">
            <span
              className="material-symbols-outlined text-title-md text-secondary dark:text-dark-secondary shrink-0 mt-0.5"
              aria-hidden="true"
            >
              check_small
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function ServicesSection() {
  return (
    <section
      id="what-i-do"
      className="scroll-mt-20 py-section-sm lg:py-section-lg border-b border-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-sm uppercase text-secondary dark:text-dark-secondary">
            // What I Do
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary dark:text-dark-primary text-balance">
            Practical support for your operations and web products
          </h2>
        </div>

        {/* Track 01: Web Development */}
        <div id="track-web-dev" className="scroll-mt-24 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm pb-gutter-sm border-b border-outline-variant dark:border-dark-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm uppercase text-secondary dark:text-dark-secondary">
                // 01 · Web Development
              </span>
              <h3 className="font-headline text-headline-sm text-primary dark:text-dark-primary">
                Front-end engineering &amp; site maintenance
              </h3>
            </div>
            <span className="font-mono text-mono-sm text-on-surface-muted dark:text-dark-on-surface-muted">
              5+ years experience
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {WEB_DEV_SERVICES.map((service) => (
              <ServiceCard key={service.title} item={service} />
            ))}
          </div>
        </div>

        {/* Track 02: Operations & Admin */}
        <div id="track-ops-admin" className="scroll-mt-24 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm pb-gutter-sm border-b border-outline-variant dark:border-dark-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm uppercase text-secondary dark:text-dark-secondary">
                // 02 · Operations &amp; Admin
              </span>
              <h3 className="font-headline text-headline-sm text-primary dark:text-dark-primary">
                Data entry, spreadsheets &amp; VA support
              </h3>
            </div>
            <span className="font-mono text-mono-sm text-on-surface-muted dark:text-dark-on-surface-muted">
              Part-time
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {OPS_ADMIN_SERVICES.map((service) => (
              <ServiceCard key={service.title} item={service} />
            ))}
          </div>
        </div>

        <p className="font-body text-body-sm text-on-surface-muted dark:text-dark-on-surface-muted bg-surface-container dark:bg-dark-surface-container border border-outline-variant dark:border-dark-outline-variant rounded px-gutter-md py-gutter-sm max-w-3xl">
          My email and task-management samples are practice projects. I&apos;m
          continuing to develop my administrative workflow and client-support
          skills.
        </p>
      </div>
    </section>
  );
}
