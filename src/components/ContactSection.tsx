import { AtSign, Laptop, Link2, Mail, MapPin } from 'lucide-react';
import { EMAIL_ADDRESS, LINKEDIN_URL } from '../data/portfolio';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 py-section-sm lg:py-section-lg bg-plum-ink text-plum-white"
    >
      <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase text-accent">
              // Let&apos;s Connect
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-plum-white text-balance">
              Let&apos;s build, organize, and move your work forward.
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md max-w-prose">
            <p className="font-body text-body-lg text-on-plum-muted text-pretty">
              Whether you need a front-end engineer to build and maintain your
              web applications, or dependable support organizing information,
              spreadsheets, and day-to-day operations, I&apos;d be happy to
              connect.
            </p>
            <p className="font-body text-body-md text-on-plum-muted text-pretty">
              I&apos;m always open to learning about your product, understanding
              your workflow, and exploring how I can contribute.
            </p>
            <p className="font-body text-body-md text-plum-white">
              Let&apos;s start a conversation.
            </p>
          </div>

          <div>
            <a
              href={`mailto:${EMAIL_ADDRESS}`}
              className="whitespace-nowrap inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent text-on-accent font-body text-label-lg transition-colors duration-150 ease-state-change hover:bg-[#ffeed9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plum-white focus-visible:ring-offset-2 focus-visible:ring-offset-plum-ink"
            >
              <Mail className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span>Get in Touch</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-deep-plum border border-deep-plum rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-md text-accent pb-gutter-xs border-b border-contact-divider">
              Contact Details
            </h3>

            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <AtSign
                  className="w-5 h-5 text-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col min-w-0">
                  <dt className="font-body text-label-sm uppercase text-on-plum-muted">
                    Email
                  </dt>
                  <dd className="font-body text-body-md text-plum-white break-all sm:break-normal">
                    <a
                      href={`mailto:${EMAIL_ADDRESS}`}
                      className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                    >
                      {EMAIL_ADDRESS}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <Link2
                  className="w-5 h-5 text-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col min-w-0">
                  <dt className="font-body text-label-sm uppercase text-on-plum-muted">
                    LinkedIn
                  </dt>
                  <dd className="font-body text-body-md text-plum-white">
                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                    >
                      linkedin.com/in/markjaycada
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <MapPin
                  className="w-5 h-5 text-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col">
                  <dt className="font-body text-label-sm uppercase text-on-plum-muted">
                    Location
                  </dt>
                  <dd className="font-body text-body-md text-plum-white">
                    Philippines
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <Laptop
                  className="w-5 h-5 text-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col">
                  <dt className="font-body text-label-sm uppercase text-on-plum-muted">
                    Work arrangement
                  </dt>
                  <dd className="font-body text-body-md text-plum-white">
                    Remote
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
