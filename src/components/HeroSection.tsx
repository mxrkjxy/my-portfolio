import { HERO_CONTENT, SITE_META, type NavSectionKey } from '../data/portfolioData';

interface HeroSectionProps {
  onNavClick: (section: NavSectionKey, subAnchor?: string | null) => void;
}

export function HeroSection({ onNavClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="scroll-mt-0 flex-1 py-6 sm:py-8 lg:py-10 flex items-center"
    >
      <div className="w-full max-w-4xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="max-w-4xl flex flex-col gap-5 sm:gap-6">
          <div className="flex flex-col gap-2 sm:gap-2.5">
            <p className="font-mono text-mono-md text-secondary">{HERO_CONTENT.greeting}</p>
            <h1 className="font-display text-[44px] leading-[1.08] sm:text-display-lg tracking-tight text-primary">
              {HERO_CONTENT.firstName}
              <span
                className="hero-cursor inline-block w-1 h-[0.78em] bg-accent-text align-baseline ml-1.5 translate-y-[0.05em]"
                aria-hidden="true"
              />
            </h1>
            <p className="font-display text-[24px] leading-[1.2] sm:text-[34px] lg:text-[38px] font-semibold tracking-tight text-accent-text text-balance pt-0.5">
              {HERO_CONTENT.roleHeadline}
            </p>
          </div>

          <p className="font-title text-[18px] leading-[1.4] sm:text-[22px] sm:leading-[1.35] font-semibold text-on-surface text-balance">
            {HERO_CONTENT.subtitle}
          </p>

          <p className="max-w-[66ch] font-body text-body-md sm:text-body-lg text-on-surface/90 dark:text-on-surface-muted text-pretty">
            {HERO_CONTENT.description}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {HERO_CONTENT.focusAreas.map((area) => {
              const anchorId = area.href.replace(/^#/, '');
              return (
                <a
                  key={area.label}
                  href={area.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavClick(area.navSection, anchorId);
                  }}
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-surface-container border border-outline-variant font-body text-body-sm font-semibold text-on-surface transition-colors duration-state-change ease-state-change hover:border-accent hover:text-primary hover:bg-accent-soft/60 dark:hover:bg-surface-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap shrink-0"
                >
                  <span aria-hidden="true" className="font-mono font-bold text-accent-text">
                    #
                  </span>
                  <span>{area.label}</span>
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 text-on-surface-muted pt-1">
            <span
              className="material-symbols-outlined text-[16px] text-accent-text shrink-0"
              aria-hidden="true"
            >
              location_on
            </span>
            <p className="font-body text-body-sm">{HERO_CONTENT.locationNote}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm sm:gap-3 pt-6 mt-6 border-t border-outline-variant/80">
          <a
            href={HERO_CONTENT.primaryCtaHref}
            onClick={(e) => {
              e.preventDefault();
              onNavClick('contact');
            }}
            className="inline-flex items-center justify-center gap-gutter-sm px-6 py-2.5 rounded-[10px] bg-accent text-on-accent font-body text-label-lg font-medium [-webkit-tap-highlight-color:transparent] transition-[background-color,color,transform] duration-state-change ease-state-change motion-reduce:transition-none hover:bg-accent-hover hover:text-white active:bg-accent-hover active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0"
          >
            <span>{HERO_CONTENT.primaryCtaLabel}</span>
          </a>

          <a
            href={SITE_META.resumeUrl}
            download={SITE_META.resumeFilename}
            className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded-[10px] bg-surface-container-low dark:bg-[#110f14] border border-outline dark:border-white/[0.18] text-primary font-body text-label-lg font-semibold [-webkit-tap-highlight-color:transparent] transition-[background-color,border-color,color,transform] duration-state-change ease-state-change motion-reduce:transition-none hover:bg-surface-container dark:hover:bg-white/[0.07] dark:hover:border-white/[0.28] active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              download
            </span>
            <span>{HERO_CONTENT.secondaryCtaLabel}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
