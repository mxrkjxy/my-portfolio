import { WHAT_I_DO_CONTENT, type ServiceCard } from '../data/portfolioData';

function ServiceCardItem({ service }: { service: ServiceCard }) {
  return (
    <article className="h-full bg-surface-card text-on-surface-card border border-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
      <header className="flex items-start gap-gutter-md">
        <div className="w-11 h-11 rounded bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            {service.icon}
          </span>
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <h4 className="font-title text-title-lg text-primary">{service.title}</h4>
        </div>
      </header>
      <ul className="flex flex-col gap-gutter-sm text-on-surface font-body text-body-md">
        {service.items.map((item) => (
          <li key={item} className="flex items-start gap-gutter-sm">
            <span
              className="material-symbols-outlined text-title-md text-secondary shrink-0 mt-0.5"
              aria-hidden="true"
            >
              check_small
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function WhatIDoSection() {
  return (
    <section
      id="what-i-do"
      className="scroll-mt-20 py-section-sm lg:py-section-lg border-b border-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-sm uppercase text-secondary">
            {WHAT_I_DO_CONTENT.kicker}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
            {WHAT_I_DO_CONTENT.heading}
          </h2>
        </div>

        {WHAT_I_DO_CONTENT.tracks.map((track) => (
          <div key={track.id} id={track.id} className="scroll-mt-24 flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm pb-gutter-sm border-b border-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm uppercase text-secondary">
                  {track.kicker}
                </span>
                <h3 className="font-headline text-headline-sm text-primary">{track.title}</h3>
              </div>
              <span className="font-mono text-mono-sm text-on-surface-muted">{track.meta}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              {track.services.map((service) => (
                <ServiceCardItem key={service.title} service={service} />
              ))}
            </div>
          </div>
        ))}

        <p className="font-body text-body-sm text-on-surface-muted bg-surface-container border border-outline-variant rounded px-gutter-md py-gutter-sm max-w-3xl">
          {WHAT_I_DO_CONTENT.disclaimer}
        </p>
      </div>
    </section>
  );
}
