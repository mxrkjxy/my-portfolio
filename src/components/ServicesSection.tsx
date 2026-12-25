import {
  Check,
  ClipboardList,
  Code2,
  Database,
  Mail,
  Table,
  Wrench,
} from 'lucide-react';
import { SERVICE_TRACKS, type ServiceItem } from '../data/portfolio';

function ServiceIcon({ name }: { name: ServiceItem['icon'] }) {
  const cls = 'w-5 h-5';
  switch (name) {
    case 'code':
      return <Code2 className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'build':
      return <Wrench className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'dataset':
      return <Database className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'table_chart':
      return <Table className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'assignment':
      return <ClipboardList className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'mail':
      return <Mail className={cls} strokeWidth={1.75} aria-hidden="true" />;
  }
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
            {'// What I Do'}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
            Practical support for your operations and web products
          </h2>
        </div>

        {SERVICE_TRACKS.map((track) => (
          <div key={track.id} id={track.id} className="scroll-mt-24 flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm pb-gutter-sm border-b border-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm uppercase text-secondary">
                  {track.kicker}
                </span>
                <h3 className="font-headline text-headline-sm text-primary">{track.heading}</h3>
              </div>
              <span className="font-mono text-mono-sm text-on-surface-muted">{track.meta}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              {track.services.map((service) => (
                <article
                  key={service.title}
                  className="h-full bg-surface-card text-on-surface border border-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
                >
                  <header className="flex items-start gap-gutter-md">
                    <div className="w-11 h-11 rounded bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0">
                      <ServiceIcon name={service.icon} />
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <h4 className="font-title text-title-lg text-primary">{service.title}</h4>
                    </div>
                  </header>

                  <ul className="flex flex-col gap-gutter-sm text-on-surface font-body text-body-md">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-gutter-sm">
                        <Check
                          className="w-4 h-4 text-secondary shrink-0 mt-1"
                          strokeWidth={2.25}
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        ))}

        <p className="font-body text-body-sm text-on-surface-muted bg-surface-container border border-outline-variant rounded px-gutter-md py-gutter-sm max-w-3xl">
          My email and task-management samples are practice projects. I&apos;m continuing to
          develop my administrative workflow and client-support skills.
        </p>
      </div>
    </section>
  );
}
