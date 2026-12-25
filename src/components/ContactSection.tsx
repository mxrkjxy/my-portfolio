import { AtSign, Clock, Laptop, Link2, Mail, MapPin } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 py-section-sm lg:py-section-lg bg-primary text-on-primary"
    >
      <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase text-accent">// Let&apos;s Connect</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
              Let&apos;s build, organize, and move your work forward.
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md max-w-prose">
            <p className="font-body text-body-lg text-on-plum-muted text-pretty">
              Whether you need a front-end engineer to build and maintain your web applications, or
              dependable support organizing information, spreadsheets, and day-to-day operations,
              I&apos;d be happy to connect.
            </p>
            <p className="font-body text-body-md text-on-plum-muted text-pretty">
              I&apos;m always open to learning about your product, understanding your workflow, and
              exploring how I can contribute.
            </p>
            <p className="font-body text-body-md text-on-primary">Let&apos;s start a conversation.</p>
          </div>

          <div>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent text-on-accent font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              <Mail className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Get in Touch</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-secondary border border-secondary rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-md text-accent pb-gutter-xs border-b border-primary dark:border-dark-primary">
              Contact Details
            </h3>

            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <AtSign className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <dt className="font-body text-label-sm uppercase text-on-plum-muted">Email</dt>
                  <dd className="font-body text-body-md text-on-primary">
                    <a href={`mailto:${CONTACT_INFO.email}`} className="hover:underline">
                      {CONTACT_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <Link2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <dt className="font-body text-label-sm uppercase text-on-plum-muted">LinkedIn</dt>
                  <dd className="font-body text-body-md text-on-primary">
                    <a
                      href={CONTACT_INFO.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {CONTACT_INFO.linkedinLabel}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <dt className="font-body text-label-sm uppercase text-on-plum-muted">Location</dt>
                  <dd className="font-body text-body-md text-on-primary">{CONTACT_INFO.location}</dd>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <dt className="font-body text-label-sm uppercase text-on-plum-muted">
                    Availability
                  </dt>
                  <dd className="font-body text-body-md text-on-primary">
                    {CONTACT_INFO.availability}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <Laptop className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col">
                  <dt className="font-body text-label-sm uppercase text-on-plum-muted">
                    Work arrangement
                  </dt>
                  <dd className="font-body text-body-md text-on-primary">
                    {CONTACT_INFO.arrangement}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
