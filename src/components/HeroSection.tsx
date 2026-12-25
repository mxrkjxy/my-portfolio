import { ArrowDown, ClipboardList, Code2, Download } from 'lucide-react';
import { NavSectionId } from '../data/portfolio';

interface HeroSectionProps {
  onSelectNav: (section: NavSectionId) => void;
}

export function HeroSection({ onSelectNav }: HeroSectionProps) {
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
                // Hi, I&apos;m
              </span>
              Mark
              <span
                className="hero-cursor inline-block w-1 h-[0.82em] bg-accent align-baseline ml-1.5 translate-y-[0.06em]"
                aria-hidden="true"
              />
            </h1>
            <p className="font-title text-title-lg text-secondary pt-gutter-xs text-balance">
              Front-end web development &amp; dependable operations support.
            </p>
          </div>

          <div className="max-w-prose">
            <p className="font-body text-body-lg text-on-surface text-pretty">
              I&apos;m a software engineer with 5+ years of front-end development experience. I
              help teams and business owners build reliable web interfaces and keep daily
              operations organized through accurate data entry, spreadsheets, and admin support.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#contact"
              onClick={() => onSelectNav('contact')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0"
            >
              Let&apos;s Work Together
            </a>
            <a
              href={`${import.meta.env.BASE_URL}Mark-Jay-Cada-Resume.pdf`}
              download="Mark-Jay-Cada-Resume.pdf"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded text-primary font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0"
            >
              <Download className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
              <span>Download Resume</span>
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
              Based in the Philippines · Available for remote work
            </p>
          </div>

          {/* Client Track Quick-Jump Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
            <a
              href="#track-web-dev"
              onClick={() => onSelectNav('what-i-do')}
              className="group flex flex-col justify-between gap-gutter-sm p-gutter-md rounded-md bg-surface-card border border-outline-variant transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0">
                    <Code2 className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="font-title text-title-md text-primary">Web Development</span>
                </div>
                <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                  Front-end interfaces, e-commerce features, and ongoing site maintenance.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-secondary">
                <span>See dev services</span>
                <ArrowDown
                  className="w-3.5 h-3.5 transition-transform duration-state-change group-hover:translate-y-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
            </a>

            <a
              href="#track-ops-admin"
              onClick={() => onSelectNav('what-i-do')}
              className="group flex flex-col justify-between gap-gutter-sm p-gutter-md rounded-md bg-surface-card border border-outline-variant transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0">
                    <ClipboardList
                      className="w-[18px] h-[18px]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="font-title text-title-md text-primary">
                    Operations &amp; Admin
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                  Accurate data entry, spreadsheet trackers, and day-to-day VA support.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-secondary">
                <span>See admin services</span>
                <ArrowDown
                  className="w-3.5 h-3.5 transition-transform duration-state-change group-hover:translate-y-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
