import { ArrowUp, Mail } from 'lucide-react';
import { CONTACT_INFO, NAV_ITEMS, NavSectionId } from '../data/portfolio';
import { LogoBraceState } from '../hooks/useLogoBraces';
import { LogoMark } from './LogoMark';

interface FooterProps {
  braces: LogoBraceState;
  showBackToTop: boolean;
  onSelectNav: (section: NavSectionId) => void;
  onScrollToTop: () => void;
}

export function Footer({
  braces,
  showBackToTop,
  onSelectNav,
  onScrollToTop,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="bg-surface-container border-t border-outline-variant pt-gutter-xl pb-24 transition-colors duration-state-change">
        <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg md:gap-gutter-md lg:gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <LogoMark
                braces={braces}
                onClick={() => onSelectNav('home')}
                className="w-fit"
              />
              <span className="font-body text-body-sm text-on-surface-muted">
                Software Engineer &amp; Virtual Assistant
              </span>
            </div>

            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-x-3.5 gap-y-gutter-sm lg:gap-gutter-lg shrink-0"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => onSelectNav(item.id)}
                  className="whitespace-nowrap font-body text-body-sm text-on-surface hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent rounded"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col md:items-end gap-gutter-xs">
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LinkedIn: ${CONTACT_INFO.linkedinLabel}`}
                className="inline-flex items-center gap-2 font-body text-body-sm text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>{CONTACT_INFO.linkedinHandle}</span>
              </a>

              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub: github.com/mxrkjxy"
                className="inline-flex items-center gap-2 font-body text-body-sm text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0" aria-hidden="true">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
                </svg>
                <span>{CONTACT_INFO.githubHandle}</span>
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                aria-label={`Email: ${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-2 font-body text-body-sm text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
              >
                <Mail className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="pt-gutter-md border-t border-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm">
            <p className="font-body text-body-sm text-on-surface-muted tabular-nums">
              © {currentYear} MJC. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={onScrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="no-print inline-flex fixed bottom-6 right-6 z-40 items-center justify-center w-11 h-11 rounded-full bg-surface-card text-primary border border-outline-variant shadow-sm transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ArrowUp className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}
    </>
  );
}
