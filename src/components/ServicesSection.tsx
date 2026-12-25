import {
  Check,
  ClipboardList,
  Code2,
  Database,
  Mail,
  Table2,
  Wrench,
} from 'lucide-react';
import {
  OPS_ADMIN_SERVICES,
  WEB_DEV_SERVICES,
  type ServiceCardItem,
} from '../data/portfolio';

function ServiceIcon({ icon }: { icon: ServiceCardItem['icon'] }) {
  const iconClass = 'w-5 h-5';
  switch (icon) {
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'build':
      return <Wrench className={iconClass} aria-hidden="true" />;
    case 'dataset':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'table_chart':
      return <Table2 className={iconClass} aria-hidden="true" />;
    case 'assignment':
      return <ClipboardList className={iconClass} aria-hidden="true" />;
    case 'mail':
      return <Mail className={iconClass} aria-hidden="true" />;
  }
}

function ServiceCard({ service }: { service: ServiceCardItem }) {
  return (
    <article className="h-full bg-surface-card text-on-surface-card border border-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
      <header className="flex items-start gap-gutter-md">
        <div className="w-11 h-11 rounded bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0">
          <ServiceIcon icon={service.icon} />
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <h4 className="font-title text-title-lg text-primary">
            {service.title}
          </h4>
        </div>
      </header>
      <ul className="flex flex-col gap-gutter-sm text-on-surface font-body text-body-md">
        {service.points.map((point) => (
          <li key={point} className="flex items-start gap-gutter-sm">
            <Check
              className="w-4 h-4 text-secondary shrink-0 mt-1"
              strokeWidth={2.5}
              aria-hidden="true"
            />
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
      className="scroll-mt-20 py-section-sm lg:py-section-lg border-b border-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-sm uppercase text-secondary">
            // What I Do
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
            Practical support for your operations and web products
          </h2>
        </div>

        {/* Track 01: Web Development */}
        <div id="track-web-dev" className="scroll-mt-24 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm pb-gutter-sm border-b border-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm uppercase text-secondary">
                // 01 · Web Development
              </span>
              <h3 className="font-headline text-headline-sm text-primary">
                Front-end engineering &amp; site maintenance
              </h3>
            </div>
            <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums">
              5+ years experience
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {WEB_DEV_SERVICES.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>

        {/* Track 02: Operations & Admin */}
        <div id="track-ops-admin" className="scroll-mt-24 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm pb-gutter-sm border-b border-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm uppercase text-secondary">
                // 02 · Operations &amp; Admin
              </span>
              <h3 className="font-headline text-headline-sm text-primary">
                Data entry, spreadsheets &amp; VA support
              </h3>
            </div>
            <span className="font-mono text-mono-sm text-on-surface-muted">
              Part-time
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {OPS_ADMIN_SERVICES.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>

        <p className="font-body text-body-sm text-on-surface-muted bg-surface-container border border-outline-variant rounded px-gutter-md py-gutter-sm max-w-3xl">
          My email and task-management samples are practice projects. I&apos;m
          continuing to develop my administrative workflow and client-support
          skills.
        </p>
      </div>
    </section>
  );
}
