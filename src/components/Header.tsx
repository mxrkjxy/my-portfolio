import { useEffect, useRef, useState } from 'react';
import { HEADER_CONTENT, NAV_ITEMS, type NavSectionKey } from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useTheme';
import { AnimatedLogo } from './AnimatedLogo';

interface HeaderProps {
  activeNav: NavSectionKey;
  onNavClick: (section: NavSectionKey) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  braces: { open: string; close: string; opacity: number };
}

export function Header({ activeNav, onNavClick, theme, onToggleTheme, braces }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [squeezingNav, setSqueezingNav] = useState<NavSectionKey | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const squeezeTimerRef = useRef<number | null>(null);

  const isDark = theme === 'dark';
  const themeLabel = isDark ? HEADER_CONTENT.switchToLightLabel : HEADER_CONTENT.switchToDarkLabel;
  const themeIcon = isDark ? 'light_mode' : 'dark_mode';

  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      if (mobileMenuOpen && headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mdQuery = window.matchMedia('(min-width: 768px)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };
    if (mdQuery.addEventListener) {
      mdQuery.addEventListener('change', handleChange);
      return () => mdQuery.removeEventListener('change', handleChange);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (squeezeTimerRef.current !== null) {
        window.clearTimeout(squeezeTimerRef.current);
      }
    };
  }, []);

  const handleDesktopNavClick = (section: NavSectionKey) => {
    onNavClick(section);
    setSqueezingNav(null);
    if (squeezeTimerRef.current !== null) {
      window.clearTimeout(squeezeTimerRef.current);
    }
    requestAnimationFrame(() => {
      setSqueezingNav(section);
      squeezeTimerRef.current = window.setTimeout(() => {
        setSqueezingNav(null);
      }, 300);
    });
  };

  const handleMobileNavClick = (section: NavSectionKey) => {
    onNavClick(section);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 bg-surface border-b border-outline-variant"
      >
        <div className="max-w-6xl mx-auto px-page-margin h-20 flex items-center justify-between md:gap-4 lg:gap-gutter-lg">
          <AnimatedLogo braces={braces} onClick={() => onNavClick('home')} />

          {/* Desktop Navigation */}
          <nav
            aria-label={HEADER_CONTENT.primaryNavAriaLabel}
            className="hidden md:flex items-center md:gap-1.5 lg:gap-gutter-md"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              const isSqueezing = squeezingNav === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => handleDesktopNavClick(item.id)}
                  className={`nav-link whitespace-nowrap shrink-0 inline-flex items-baseline gap-0.5 font-body text-label-lg py-1 md:px-0.5 lg:px-1 hover:text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent rounded ${
                    isActive ? 'text-primary' : 'text-on-surface-muted'
                  } ${isSqueezing ? 'is-squeezing' : ''}`}
                >
                  <span
                    className={`nav-brace font-mono text-accent transition-opacity duration-state-change ease-state-change ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  >
                    {'{'}
                  </span>
                  <span className="nav-link-label">{item.label}</span>
                  <span
                    className={`nav-brace font-mono text-accent transition-opacity duration-state-change ease-state-change ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  >
                    {'}'}
                  </span>
                </a>
              );
            })}

            <button
              id="theme-toggle"
              type="button"
              onClick={onToggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="md:ml-1.5 lg:ml-0 inline-flex items-center justify-center w-10 h-10 shrink-0 rounded border border-outline-variant bg-surface-card text-primary transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {themeIcon}
              </span>
            </button>

            <a
              href={HEADER_CONTENT.ctaHref}
              onClick={() => onNavClick('contact')}
              className="md:ml-2 lg:ml-0 whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-gutter-sm md:px-3.5 lg:px-5 py-2.5 rounded bg-accent text-on-accent font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-accent-soft hover:text-on-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <span>{HEADER_CONTENT.ctaLabel}</span>
            </a>
          </nav>

          {/* Mobile Controls: Theme Toggle & Menu Toggle */}
          <div className="flex items-center gap-gutter-sm md:hidden">
            <button
              id="theme-toggle-mobile"
              type="button"
              onClick={onToggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="inline-flex items-center justify-center w-11 h-11 touch-manipulation rounded border border-outline-variant bg-surface-card text-primary transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-title-lg pointer-events-none"
                aria-hidden="true"
              >
                {themeIcon}
              </span>
            </button>

            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={HEADER_CONTENT.toggleMenuAriaLabel}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex items-center justify-center w-11 h-11 touch-manipulation rounded border border-outline-variant bg-surface-card text-primary transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-title-lg pointer-events-none"
                aria-hidden="true"
              >
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden absolute inset-x-0 top-full z-50 bg-surface-card border-t border-b border-outline-variant px-page-margin py-gutter-lg shadow-lg max-h-[calc(100vh-5rem)] overflow-y-auto"
          >
            <nav aria-label={HEADER_CONTENT.mobileNavAriaLabel} className="flex flex-col gap-gutter-xs">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => handleMobileNavClick(item.id)}
                    className={`nav-link w-full min-h-[44px] flex items-baseline gap-0.5 font-body text-body-md px-3 py-2.5 rounded hover:bg-surface-container hover:text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent ${
                      isActive ? 'text-primary' : 'text-on-surface-muted'
                    }`}
                  >
                    <span
                      className={`nav-brace font-mono text-accent transition-opacity duration-state-change ease-state-change ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                      aria-hidden="true"
                    >
                      {'{'}
                    </span>
                    <span className="nav-link-label">{item.label}</span>
                    <span
                      className={`nav-brace font-mono text-accent transition-opacity duration-state-change ease-state-change ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                      aria-hidden="true"
                    >
                      {'}'}
                    </span>
                  </a>
                );
              })}

              <a
                href={HEADER_CONTENT.ctaHref}
                onClick={() => handleMobileNavClick('contact')}
                className="mt-gutter-sm inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent text-on-accent font-body text-label-lg text-center transition-colors duration-state-change ease-state-change hover:bg-accent-soft hover:text-on-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card"
              >
                <span>{HEADER_CONTENT.ctaLabel}</span>
              </a>
            </nav>
          </div>
        )}
      </header>

      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 top-20 z-40 bg-black/60 md:hidden"
        />
      )}
    </>
  );
}
