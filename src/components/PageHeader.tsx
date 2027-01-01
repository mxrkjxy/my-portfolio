import { HEADER_CONTENT, NAV_ITEMS, SIDEBAR_CONTENT, type NavSectionKey } from '../data/portfolioData';
import { useTooltip } from './Tooltip';

function MobileSidebarIcon({ className = 'w-[20px] h-[20px]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9.5 3.5H8.5A4.5 4.5 0 0 0 4 8v8a4.5 4.5 0 0 0 4.5 4.5h1Z"
        fill="currentColor"
        stroke="none"
      />
      <rect x="4" y="3.5" width="16" height="17" rx="4.5" />
    </svg>
  );
}

interface PageHeaderProps {
  activePage: NavSectionKey;
  bgClass: string;
  onConnectClick: () => void;
  mobileMenuOpen?: boolean;
  onOpenMobileMenu?: () => void;
  showDesktopSidebarToggle?: boolean;
  onShowDesktopSidebar?: () => void;
}

export function PageHeader({
  activePage,
  bgClass,
  onConnectClick,
  mobileMenuOpen = false,
  onOpenMobileMenu,
  showDesktopSidebarToggle = false,
  onShowDesktopSidebar,
}: PageHeaderProps) {
  const currentNav = NAV_ITEMS.find((item) => item.id === activePage);
  const pageTitle = activePage === 'new' ? 'Welcome' : (currentNav?.label ?? 'Welcome');
  const isContactPage = activePage === 'contact';
  const menuTooltip = useTooltip({
    placement: 'bottom',
    label: SIDEBAR_CONTENT.expandLabel,
    disabled: mobileMenuOpen,
  });
  const connectTooltip = useTooltip({
    placement: 'bottom',
    label: HEADER_CONTENT.ctaLabel,
  });

  const handleToggleClick = () => {
    menuTooltip.hide();
    if (showDesktopSidebarToggle && typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches) {
      onShowDesktopSidebar?.();
    } else {
      onOpenMobileMenu?.();
    }
  };

  return (
    <header
      className={`relative z-30 h-[58px] pt-3 pb-1.5 shrink-0 flex items-center justify-between gap-3 px-4 sm:px-page-margin ${bgClass}`}
    >
      <div className="min-w-0 flex items-center gap-2">
        {(onOpenMobileMenu || showDesktopSidebarToggle) && (
          <button
            type="button"
            onClick={handleToggleClick}
            aria-label={SIDEBAR_CONTENT.expandLabel}
            aria-expanded={showDesktopSidebarToggle ? false : mobileMenuOpen}
            {...menuTooltip.getTriggerProps()}
            className={`${
              showDesktopSidebarToggle ? 'inline-flex md:hidden lg:inline-flex' : 'md:hidden inline-flex'
            } -ml-1.5 w-9 h-9 items-center justify-center rounded-[8px] shrink-0 text-on-surface-muted hover:text-primary hover:bg-primary/[0.06] dark:hover:bg-white/[0.07] [-webkit-tap-highlight-color:transparent] transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent`}
          >
            <MobileSidebarIcon />
          </button>
        )}
        <span className="font-display text-title-sm sm:text-title-md font-semibold tracking-tight truncate text-primary">
          {pageTitle}
        </span>
      </div>

      <a
        href={HEADER_CONTENT.ctaHref}
        onClick={(e) => {
          e.preventDefault();
          connectTooltip.hide();
          onConnectClick();
        }}
        aria-label={HEADER_CONTENT.ctaLabel}
        aria-current={isContactPage ? 'page' : undefined}
        {...connectTooltip.getTriggerProps()}
        className="w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded shrink-0 [-webkit-tap-highlight-color:transparent] transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 text-on-surface-muted hover:text-primary focus-visible:ring-primary dark:focus-visible:ring-accent"
      >
        <span className="material-symbols-outlined text-[20px] leading-none" aria-hidden="true">
          mail
        </span>
      </a>
      {menuTooltip.tooltipNode}
      {connectTooltip.tooltipNode}
    </header>
  );
}
