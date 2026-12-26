import { PROFILE_CONTENT } from '../data/portfolioData';

export function ProfileSection() {
  return (
    <section
      id="my-story"
      className="scroll-mt-20 py-section-sm lg:py-section-lg bg-surface-container-low border-b border-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Story Left: Editorial Narrative */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase text-secondary">
              {PROFILE_CONTENT.kicker}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              {PROFILE_CONTENT.heading}
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md max-w-prose">
            {PROFILE_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index} className="font-body text-body-md text-on-surface text-pretty">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg max-w-prose">
            <p className="font-body text-body-md text-primary text-pretty">
              {PROFILE_CONTENT.closingNote}
            </p>
          </div>
        </div>

        {/* Story Right: Working Values */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs pb-gutter-xs">
            <span className="font-mono text-mono-sm uppercase text-secondary">
              {PROFILE_CONTENT.valuesKicker}
            </span>
            <h3 className="font-headline text-headline-sm text-primary">
              {PROFILE_CONTENT.valuesHeading}
            </h3>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {PROFILE_CONTENT.values.map((value) => (
              <div
                key={value.title}
                className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-md"
              >
                <div className="w-10 h-10 rounded bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {value.icon}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h4 className="font-title text-title-md text-primary">{value.title}</h4>
                  <p className="font-body text-body-md text-on-surface-muted">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
