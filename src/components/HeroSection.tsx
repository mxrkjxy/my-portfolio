import { ArrowDown, ClipboardList, Code, Download } from 'lucide-react';
import { RESUME_URL } from '../data/portfolioData';

export function HeroSection() {
  return (
    <section
      id="home"
      className="scroll-mt-20 py-section-sm lg:py-section-lg border-b border-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-page-margin">
        <div className="max-w-3xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary dark:text-dark-primary">
              <span className="block font-mono text-mono-md text-secondary dark:text-dark-secondary mb-gutter-xs">
                // Hi, I&apos;m
              </span>
              Mark
              <span
                className="hero-cursor inline-block w-1 h-[0.82em] bg-accent align-baseline ml-1.5 translate-y-[0.06em]"
                aria-hidden="true"
              />
            </h1>
            <p className="font-title text-title-lg text-secondary dark:text-dark-secondary pt-gutter-xs text-balance">
              Front-end web development &amp; dependable operations support.
            </p>
          </div>

          <div className="max-w-prose">
            <p className="font-body text-body-lg text-on-surface dark:text-dark-on-surface text-pretty">
              I&apos;m a software engineer with 5+ years of front-end development experience.
              I help teams and business owners build reliable web interfaces and keep daily
              operations organized through accurate data entry, spreadsheets, and admin support.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#contact"
              className="whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary font-body text-label-lg transition-colors duration-150 ease-out hover:bg-secondary dark:hover:bg-dark-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <span>Let&apos;s Work Together</span>
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded text-primary dark:text-dark-primary font-body text-label-lg transition-colors duration-150 ease-out hover:bg-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <Download className="w-[18px] h-[18px]" strokeWidth={1.9} aria-hidden="true" />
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
            <p className="font-body text-body-sm text-on-surface-muted dark:text-dark-on-surface-muted">
              Based in the Philippines · Available for remote work · 20–25 hours per week
            </p>
          </div>

          {/* Client Track Quick-Jump Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
            <a
              href="#track-web-dev"
              className="group flex flex-col justify-between gap-gutter-sm p-gutter-md rounded-md bg-surface-card dark:bg-dark-surface-card border border-outline-variant dark:border-dark-outline-variant transition-colors duration-150 ease-out hover:bg-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded bg-accent-soft dark:bg-dark-accent-soft text-on-accent-soft dark:text-dark-on-accent-soft flex items-center justify-center shrink-0">
                    <Code className="w-[18px] h-[18px]" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className="font-title text-title-md text-primary dark:text-dark-primary">
                    Web Development
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                  Front-end interfaces, e-commerce features, and ongoing site maintenance.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-secondary dark:text-dark-secondary">
                <span>See dev services</span>
                <ArrowDown
                  className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-y-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
            </a>

            <a
              href="#track-ops-admin"
              className="group flex flex-col justify-between gap-gutter-sm p-gutter-md rounded-md bg-surface-card dark:bg-dark-surface-card border border-outline-variant dark:border-dark-outline-variant transition-colors duration-150 ease-out hover:bg-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-9 h-9 rounded bg-accent-soft dark:bg-dark-accent-soft text-on-accent-soft dark:text-dark-on-accent-soft flex items-center justify-center shrink-0">
                    <ClipboardList
                      className="w-[18px] h-[18px]"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="font-title text-title-md text-primary dark:text-dark-primary">
                    Operations &amp; Admin
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                  Accurate data entry, spreadsheet trackers, and day-to-day VA support.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-secondary dark:text-dark-secondary">
                <span>See admin services</span>
                <ArrowDown
                  className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-y-0.5"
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
