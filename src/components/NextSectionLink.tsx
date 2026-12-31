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
      className="w-full max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 pb-6 sm:pb-7 lg:pb-8 mt-auto shrink-0"
    >
      <div className="pt-4 border-t border-outline-variant/80 flex flex-col items-start gap-2.5">
        <span className="font-body text-body-sm font-medium text-on-surface-muted">
          {KEEP_EXPLORING_CONTENT.heading}
        </span>

        <ul className="flex flex-col items-start gap-1.5 w-full">
          {otherPages.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavClick(item.id);
                }}
                className="group inline-flex items-start gap-2 min-h-[28px] py-1 font-body text-body-sm text-on-surface-muted [-webkit-tap-highlight-color:transparent] transition-colors duration-state-change ease-state-change motion-reduce:transition-none hover:text-primary active:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-surface rounded-sm"
              >
                <svg
                  className="w-[15px] h-[15px] mt-[2.5px] shrink-0 text-on-surface-muted transition-[color,transform] duration-state-change ease-state-change motion-reduce:transition-none group-hover:text-accent-text group-hover:translate-x-0.5 motion-reduce:transform-none"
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
                <span className="border-b border-dotted border-outline/55 dark:border-white/[0.16] pb-[1px] transition-colors duration-state-change ease-state-change motion-reduce:transition-none group-hover:border-accent-text/75">
                  {KEEP_EXPLORING_CONTENT.prompts[item.id]}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
