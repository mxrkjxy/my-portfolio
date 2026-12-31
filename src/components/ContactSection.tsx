import { useState } from 'react';
import { CONTACT_CONTENT } from '../data/portfolioData';
import { useTooltip } from './Tooltip';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const { info, labels } = CONTACT_CONTENT;
  const copyTooltip = useTooltip({
    placement: 'top',
    label: copied ? labels.emailCopiedTitle : labels.copyEmail,
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(info.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard access is blocked
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-0 pt-section-sm pb-8 lg:pt-section-lg lg:pb-10 bg-surface text-on-surface"
    >
      <div className="w-full max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 xl:grid-cols-12 gap-gutter-xl items-center">
        <div className="xl:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase text-accent-text">
              {CONTACT_CONTENT.kicker}
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              {CONTACT_CONTENT.heading}
            </h1>
          </div>

          <div className="flex flex-col gap-gutter-md max-w-prose">
            {CONTACT_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index} className="font-body text-body-lg text-on-surface-muted text-pretty">
                {paragraph}
              </p>
            ))}
            <p className="font-body text-body-md text-primary">{CONTACT_CONTENT.closingLine}</p>
          </div>

          <div>
            <a
              href={`mailto:${info.email}`}
              className="inline-flex items-center justify-center gap-gutter-sm px-6 py-2.5 rounded-[10px] bg-accent text-on-accent font-body text-label-lg font-medium [-webkit-tap-highlight-color:transparent] transition-[background-color,color,transform] duration-state-change ease-state-change motion-reduce:transition-none hover:bg-accent-hover hover:text-white active:bg-accent-hover active:text-white active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                mail
              </span>
              <span>{CONTACT_CONTENT.ctaLabel}</span>
            </a>
          </div>
        </div>

        <div className="xl:col-span-6">
          <div className="bg-surface-card border border-outline-variant rounded-lg p-5 sm:p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-md text-primary pb-gutter-xs border-b border-outline-variant">
              {CONTACT_CONTENT.detailsHeading}
            </h2>

            <dl className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-gutter-md">
              <div className="sm:col-span-2 xl:col-span-1 flex items-start gap-gutter-md">
                <span className="w-6 h-6 flex items-center justify-center shrink-0 text-accent-text">
                  <span
                    className="material-symbols-outlined text-[22px] leading-none"
                    aria-hidden="true"
                  >
                    alternate_email
                  </span>
                </span>
                <div className="flex flex-col min-w-0 flex-1">
                  <dt className="font-body text-label-sm uppercase text-on-surface-muted">
                    {labels.email}
                  </dt>
                  <dd className="font-body text-body-md text-primary flex flex-nowrap items-center gap-1.5 min-w-0">
                    <a
                      href={`mailto:${info.email}`}
                      className="min-w-0 hover:underline break-all sm:break-normal sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                    >
                      {info.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={copied ? labels.emailCopied : labels.copyEmail}
                      {...copyTooltip.getTriggerProps()}
                      className="relative inline-flex items-center justify-center w-6 h-6 rounded text-on-surface-muted hover:text-accent-text hover:bg-surface-container transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent before:absolute before:-inset-2 before:content-['']"
                    >
                      <span
                        className="material-symbols-outlined text-[16px] leading-none"
                        aria-hidden="true"
                      >
                        {copied ? 'check' : 'content_copy'}
                      </span>
                    </button>
                    {copyTooltip.tooltipNode}
                    <span role="status" aria-live="polite" className="sr-only">
                      {copied ? labels.emailCopied : ''}
                    </span>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span className="w-6 h-6 flex items-center justify-center shrink-0 text-accent-text">
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </span>
                <div className="flex flex-col min-w-0">
                  <dt className="font-body text-label-sm uppercase text-on-surface-muted">
                    {labels.linkedin}
                  </dt>
                  <dd className="font-body text-body-md text-primary">
                    <a
                      href={info.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                    >
                      {info.linkedinLabel}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span className="w-6 h-6 flex items-center justify-center shrink-0 text-accent-text">
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
                  </svg>
                </span>
                <div className="flex flex-col min-w-0">
                  <dt className="font-body text-label-sm uppercase text-on-surface-muted">
                    {labels.github}
                  </dt>
                  <dd className="font-body text-body-md text-primary">
                    <a
                      href={info.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                    >
                      {info.githubLabel}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span className="w-6 h-6 flex items-center justify-center shrink-0 text-accent-text">
                  <span
                    className="material-symbols-outlined text-[22px] leading-none"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <dt className="font-body text-label-sm uppercase text-on-surface-muted">
                    {labels.location}
                  </dt>
                  <dd className="font-body text-body-md text-primary">{info.location}</dd>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span className="w-6 h-6 flex items-center justify-center shrink-0 text-accent-text">
                  <span
                    className="material-symbols-outlined text-[22px] leading-none"
                    aria-hidden="true"
                  >
                    laptop_mac
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <dt className="font-body text-label-sm uppercase text-on-surface-muted">
                    {labels.arrangement}
                  </dt>
                  <dd className="font-body text-body-md text-primary">{info.arrangement}</dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
