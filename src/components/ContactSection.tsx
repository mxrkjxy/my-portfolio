import { AtSign, Clock, Laptop, Link2, Mail, MapPin } from 'lucide-react';
import { CONTACT_DETAILS, EMAIL_ADDRESS, type ContactDetail } from '../data/portfolio';

function ContactIcon({ name }: { name: ContactDetail['icon'] }) {
  const cls = 'w-5 h-5 text-accent shrink-0';
  switch (name) {
    case 'alternate_email':
      return <AtSign className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'link':
      return <Link2 className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'location_on':
      return <MapPin className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'schedule':
      return <Clock className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'laptop_mac':
      return <Laptop className={cls} strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 py-section-sm lg:py-section-lg bg-plum-ink text-white"
    >
      <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase text-accent">
              {"// Let's Connect"}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white text-balance">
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
            <p className="font-body text-body-md text-white">Let&apos;s start a conversation.</p>
          </div>

          <div>
            <a
              href={`mailto:${EMAIL_ADDRESS}`}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent text-on-accent font-body text-label-lg transition-colors duration-150 ease-out hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-plum-ink"
            >
              <Mail className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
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
              {CONTACT_DETAILS.map((detail) => (
                <div key={detail.label} className="flex items-start gap-gutter-md">
                  <ContactIcon name={detail.icon} />
                  <div className="flex flex-col">
                    <dt className="font-body text-label-sm uppercase text-on-plum-muted">
                      {detail.label}
                    </dt>
                    <dd className="font-body text-body-md text-white">
                      {detail.href ? (
                        <a
                          href={detail.href}
                          target={detail.external ? '_blank' : undefined}
                          rel={detail.external ? 'noopener noreferrer' : undefined}
                          className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        detail.value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
