import { KEEP_EXPLORING_CONTENT, NAV_ITEMS, type NavSectionKey } from '../data/portfolioData';

interface NextSectionLinkProps {
  currentPage: NavSectionKey;
  onNavClick: (section: NavSectionKey) => void;
}

export function NextSectionLink({ currentPage, onNavClick }: NextSectionLinkProps) {
  const otherPages = NAV_ITEMS.filter((item) => item.id !== currentPage);

  return (
    <nav
      aria-label={KEEP_EXPLORING_CONTENT.ariaLabel}
      className="w-full max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 pb-10 sm:pb-12 lg:pb-14 mt-auto shrink-0"
    >
      <div className="pt-5 sm:pt-6 border-t border-outline-variant/80 flex flex-col items-start gap-3.5">
        <span className="font-body text-body-sm text-on-surface-muted">
          {KEEP_EXPLORING_CONTENT.heading}
        </span>

        <ul className="flex flex-col items-start gap-2.5 w-full">
          {otherPages.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavClick(item.id);
                }}
                className="group inline-flex items-start gap-2.5 py-0.5 font-body text-[16px] sm:text-[17px] leading-snug text-on-surface-muted [-webkit-tap-highlight-color:transparent] transition-colors duration-state-change ease-state-change motion-reduce:transition-none hover:text-primary active:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-surface rounded-[6px]"
              >
                <svg
                  className="w-[18px] h-[18px] mt-[3px] shrink-0 text-on-surface-muted transition-[color,transform] duration-state-change ease-state-change motion-reduce:transition-none group-hover:text-accent-text group-hover:translate-x-0.5 motion-reduce:transform-none"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 4v6a4 4 0 0 0 4 4h10" />
                  <path d="M15 10l4 4-4 4" />
                </svg>
                <span>{KEEP_EXPLORING_CONTENT.prompts[item.id]}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
