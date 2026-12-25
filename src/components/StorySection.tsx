import {
  ArrowLeftRight,
  ClipboardCheck,
  FolderOpen,
  MessageSquare,
  TrendingUp,
} from 'lucide-react';
import {
  CORE_VALUES,
  STORY_CALLOUT,
  STORY_PARAGRAPHS,
  type CoreValue,
} from '../data/portfolio';

function ValueIcon({ name }: { name: CoreValue['icon'] }) {
  const cls = 'w-5 h-5';
  switch (name) {
    case 'fact_check':
      return <ClipboardCheck className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'folder_open':
      return <FolderOpen className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'forum':
      return <MessageSquare className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'sync_alt':
      return <ArrowLeftRight className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'trending_up':
      return <TrendingUp className={cls} strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function StorySection() {
  return (
    <section
      id="my-story"
      className="scroll-mt-20 py-section-sm lg:py-section-lg bg-surface-container-low border-b border-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Story Left: Editorial Narrative */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase text-secondary">{'// My Story'}</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Software engineering craft, dependable support
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md max-w-prose">
            {STORY_PARAGRAPHS.map((paragraph, index) => (
              <p key={index} className="font-body text-body-md text-on-surface text-pretty">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg max-w-prose">
            <p className="font-body text-body-md text-primary text-pretty">{STORY_CALLOUT}</p>
          </div>
        </div>

        {/* Story Right: Working Values */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs pb-gutter-xs">
            <span className="font-mono text-mono-sm uppercase text-secondary">
              {'// How I Work'}
            </span>
            <h3 className="font-headline text-headline-sm text-primary">Core working values</h3>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {CORE_VALUES.map((value) => (
              <div
                key={value.title}
                className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-md"
              >
                <div className="w-10 h-10 rounded bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0">
                  <ValueIcon name={value.icon} />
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
