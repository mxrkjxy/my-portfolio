import {
  ArrowLeftRight,
  ClipboardCheck,
  FolderOpen,
  MessagesSquare,
  TrendingUp,
} from 'lucide-react';
import { ValueIconName, WORKING_VALUES } from '../data/portfolio';

function renderValueIcon(name: ValueIconName) {
  const props = { className: 'w-5 h-5', strokeWidth: 1.75, 'aria-hidden': true as const };
  switch (name) {
    case 'fact_check':
      return <ClipboardCheck {...props} />;
    case 'folder_open':
      return <FolderOpen {...props} />;
    case 'forum':
      return <MessagesSquare {...props} />;
    case 'sync_alt':
      return <ArrowLeftRight {...props} />;
    case 'trending_up':
      return <TrendingUp {...props} />;
  }
}

export function ProfileSection() {
  return (
    <section
      id="my-story"
      className="scroll-mt-20 py-section-sm lg:py-section-lg bg-surface-container-low border-b border-outline-variant transition-colors duration-state-change"
    >
      <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Story Left: Editorial Narrative */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase text-secondary">// Profile</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Software engineering craft, dependable support
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md max-w-prose">
            <p className="font-body text-body-md text-on-surface text-pretty">
              As a software engineer with 5+ years of experience in front-end web development,
              I&apos;ve focused on building and supporting e-commerce platforms—collaborating with
              teams to deliver reliable, user-friendly web applications.
            </p>
            <p className="font-body text-body-md text-on-surface text-pretty">
              Through that work, I&apos;ve built practical skills that carry well beyond code:
              attention to detail, structured problem-solving, documentation, task coordination,
              and clear communication.
            </p>
            <p className="font-body text-body-md text-on-surface text-pretty">
              Alongside transitioning into full-stack development, I&apos;m also exploring
              part-time General Virtual Assistant work where I can bring structure to day-to-day
              tasks, organize information, and help teams keep moving.
            </p>
            <p className="font-body text-body-md text-on-surface text-pretty">
              I&apos;m particularly interested in supporting founders, executives, and small
              businesses with administrative workflows, accurate data entry, and spreadsheet
              management.
            </p>
          </div>

          <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg max-w-prose">
            <p className="font-body text-body-md text-primary text-pretty">
              Whether I&apos;m contributing to a web product or supporting daily operations,
              I&apos;m focused on building long-term working relationships through dependable work
              and a willingness to keep learning.
            </p>
          </div>
        </div>

        {/* Story Right: Working Values */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs pb-gutter-xs">
            <span className="font-mono text-mono-sm uppercase text-secondary">// How I Work</span>
            <h3 className="font-headline text-headline-sm text-primary">Core working values</h3>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {WORKING_VALUES.map((value) => (
              <div
                key={value.title}
                className="bg-surface-card border border-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-md"
              >
                <div className="w-10 h-10 rounded bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0">
                  {renderValueIcon(value.icon)}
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
