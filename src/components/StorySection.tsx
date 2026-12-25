import {
  ArrowLeftRight,
  ClipboardCheck,
  FolderOpen,
  MessageSquare,
  TrendingUp,
} from 'lucide-react';
import { WORKING_VALUES, type WorkingValueItem } from '../data/portfolioData';

function ValueIcon({ name }: { name: WorkingValueItem['icon'] }) {
  switch (name) {
    case 'fact_check':
      return <ClipboardCheck className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'folder_open':
      return <FolderOpen className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'forum':
      return <MessageSquare className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'sync_alt':
      return <ArrowLeftRight className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'trending_up':
      return <TrendingUp className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />;
  }
}

export function StorySection() {
  return (
    <section
      id="my-story"
      className="scroll-mt-20 py-section-sm lg:py-section-lg bg-surface-container-low dark:bg-dark-surface-container-low border-b border-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Story Left: Editorial Narrative */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase text-secondary dark:text-dark-secondary">
              // My Story
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary dark:text-dark-primary text-balance">
              Software engineering craft, dependable support
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md max-w-prose">
            <p className="font-body text-body-md text-on-surface dark:text-dark-on-surface text-pretty">
              As a software engineer with 5+ years of experience in front-end web
              development, I&apos;ve focused on building and supporting e-commerce
              platforms—collaborating with teams to deliver reliable, user-friendly web
              applications.
            </p>
            <p className="font-body text-body-md text-on-surface dark:text-dark-on-surface text-pretty">
              Through that work, I&apos;ve built practical skills that carry well beyond
              code: attention to detail, structured problem-solving, documentation, task
              coordination, and clear communication.
            </p>
            <p className="font-body text-body-md text-on-surface dark:text-dark-on-surface text-pretty">
              Alongside transitioning into full-stack development, I&apos;m also exploring
              part-time General Virtual Assistant work where I can bring structure to
              day-to-day tasks, organize information, and help teams keep moving.
            </p>
            <p className="font-body text-body-md text-on-surface dark:text-dark-on-surface text-pretty">
              I&apos;m particularly interested in supporting founders, executives, and small
              businesses with administrative workflows, accurate data entry, and spreadsheet
              management.
            </p>
          </div>

          <div className="bg-surface-container dark:bg-dark-surface-container border border-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg max-w-prose">
            <p className="font-body text-body-md text-primary dark:text-dark-primary text-pretty">
              Whether I&apos;m contributing to a web product or supporting daily operations,
              I&apos;m focused on building long-term working relationships through dependable
              work and a willingness to keep learning.
            </p>
          </div>
        </div>

        {/* Story Right: Working Values */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs pb-gutter-xs">
            <span className="font-mono text-mono-sm uppercase text-secondary dark:text-dark-secondary">
              // How I Work
            </span>
            <h3 className="font-headline text-headline-sm text-primary dark:text-dark-primary">
              Core working values
            </h3>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {WORKING_VALUES.map((item) => (
              <div
                key={item.id}
                className="bg-surface-card dark:bg-dark-surface-card border border-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-md"
              >
                <div className="w-10 h-10 rounded bg-accent-soft dark:bg-dark-accent-soft text-on-accent-soft dark:text-dark-on-accent-soft flex items-center justify-center shrink-0">
                  <ValueIcon name={item.icon} />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h4 className="font-title text-title-md text-primary dark:text-dark-primary">
                    {item.title}
                  </h4>
                  <p className="font-body text-body-md text-on-surface-muted dark:text-dark-on-surface-muted">
                    {item.description}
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
