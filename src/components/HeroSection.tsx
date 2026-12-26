import { HERO_CONTENT, SITE_META, type NavSectionKey } from '../data/portfolioData';

interface HeroSectionProps {
  onNavClick: (section: NavSectionKey) => void;
}

export function HeroSection({ onNavClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="scroll-mt-20 py-section-sm lg:py-section-lg border-b border-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-page-margin">
        <div className="max-w-3xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary">
              <span className="block font-mono text-mono-md text-secondary mb-gutter-xs">
                {HERO_CONTENT.greeting}
              </span>
              {HERO_CONTENT.firstName}
              <span
                className="hero-cursor inline-block w-1 h-[0.82em] bg-accent align-baseline ml-1.5 translate-y-[0.06em]"
                aria-hidden="true"
              />
            </h1>
            <p className="font-title text-title-lg text-secondary pt-gutter-xs text-balance">
              {HERO_CONTENT.subtitle}
            </p>
          </div>

          <div className="max-w-prose">
            <p className="font-body text-body-lg text-on-surface text-pretty">
              {HERO_CONTENT.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href={HERO_CONTENT.primaryCtaHref}
              onClick={() => onNavClick('contact')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0"
            >
              <span>{HERO_CONTENT.primaryCtaLabel}</span>
            </a>

            <a
              href={SITE_META.resumeUrl}
              download={SITE_META.resumeFilename}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded text-primary font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                download
              </span>
              <span>{HERO_CONTENT.secondaryCtaLabel}</span>
            </a>
          </div>

          <div className="flex items-center gap-gutter-sm pt-gutter-xs">
            <span
              aria-hidden="true"
              className="font-mono text-mono-md font-bold text-accent shrink-0 leading-none"
            >
              #
            </span>
            <p className="font-body text-body-sm text-on-surface-muted">
              {HERO_CONTENT.locationNote}
            </p>
          </div>

          {/* Client Track Quick-Jump Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
            {HERO_CONTENT.quickJumpTracks.map((track) => (
              <a
                key={track.href}
                href={track.href}
                onClick={() => onNavClick(track.navSection)}
                className="group flex flex-col justify-between gap-gutter-sm p-gutter-md rounded-md bg-surface-card border border-outline-variant transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="w-9 h-9 rounded bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        {track.icon}
                      </span>
                    </span>
                    <span className="font-title text-title-md text-primary">{track.title}</span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                    {track.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-secondary">
                  <span>{track.linkLabel}</span>
                  <span
                    className="material-symbols-outlined text-body-md transition-transform duration-state-change group-hover:translate-y-0.5"
                    aria-hidden="true"
                  >
                    arrow_downward
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
