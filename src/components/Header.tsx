import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, type NavSectionKey } from '../data/portfolioData';
import { GlitchLogo } from './GlitchLogo';

interface HeaderProps {
  activeNav: NavSectionKey;
  isDark: boolean;
  onToggleTheme: () => void;
  brace: { open: string; close: string; opacity: number };
}

export function Header({ activeNav, isDark, onToggleTheme, brace }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleDocClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };

    const mdQuery = window.matchMedia?.('(min-width: 768px)');
    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };

    document.addEventListener('click', handleDocClick);
    document.addEventListener('keydown', handleKeyDown);
    mdQuery?.addEventListener?.('change', handleMediaChange);

    return () => {
      document.removeEventListener('click', handleDocClick);
      document.removeEventListener('keydown', handleKeyDown);
      mdQuery?.removeEventListener?.('change', handleMediaChange);
    };
  }, [mobileMenuOpen]);

  const themeLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 bg-surface dark:bg-dark-surface border-b border-outline-variant dark:border-dark-outline-variant"
      >
        <div className="max-w-6xl mx-auto px-page-margin h-20 flex items-center justify-between md:gap-4 lg:gap-gutter-lg">
          <GlitchLogo brace={brace} />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center md:gap-1.5 lg:gap-gutter-md"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`whitespace-nowrap shrink-0 inline-flex items-baseline gap-0.5 font-body text-label-lg py-1 md:px-0.5 lg:px-1 transition-colors duration-150 ease-out hover:text-primary dark:hover:text-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent rounded ${
                    isActive
                      ? 'text-primary dark:text-dark-primary'
                      : 'text-on-surface-muted dark:text-dark-on-surface-muted'
                  }`}
                >
                  <span
                    className={`font-mono text-accent transition-opacity duration-150 ease-out ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  >
                    {'{'}
                  </span>
                  <span>{item.label}</span>
                  <span
                    className={`font-mono text-accent transition-opacity duration-150 ease-out ${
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
              type="button"
              onClick={onToggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="md:ml-1.5 lg:ml-0 inline-flex items-center justify-center w-10 h-10 shrink-0 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-card dark:bg-dark-surface-card text-primary dark:text-dark-primary transition-colors duration-150 ease-out hover:bg-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Moon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
              )}
            </button>

            <a
              href="#contact"
              className="md:ml-2 lg:ml-0 whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-gutter-sm md:px-3.5 lg:px-5 py-2.5 rounded bg-accent text-on-accent font-body text-label-lg transition-colors duration-150 ease-out hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <span>Let&apos;s Connect</span>
            </a>
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-gutter-sm md:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="inline-flex items-center justify-center w-11 h-11 touch-manipulation rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-card dark:bg-dark-surface-card text-primary dark:text-dark-primary transition-colors duration-150 ease-out hover:bg-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-5 h-5 pointer-events-none" strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Moon className="w-5 h-5 pointer-events-none" strokeWidth={1.8} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMobileMenuOpen((prev) => !prev);
              }}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex items-center justify-center w-11 h-11 touch-manipulation rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-card dark:bg-dark-surface-card text-primary dark:text-dark-primary transition-colors duration-150 ease-out hover:bg-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 pointer-events-none" strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5 pointer-events-none" strokeWidth={1.8} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            onClick={(e) => e.stopPropagation()}
            className="md:hidden absolute inset-x-0 top-full z-50 bg-surface-card dark:bg-dark-surface-card border-t border-b border-outline-variant dark:border-dark-outline-variant px-page-margin py-gutter-lg shadow-lg max-h-[calc(100vh-5rem)] overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-xs">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.key;
                return (
                  <a
                    key={item.key}
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`w-full min-h-[44px] flex items-baseline gap-0.5 font-body text-body-md px-3 py-2.5 rounded hover:bg-surface-container dark:hover:bg-dark-surface-container hover:text-primary dark:hover:text-dark-primary transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent ${
                      isActive
                        ? 'text-primary dark:text-dark-primary'
                        : 'text-on-surface-muted dark:text-dark-on-surface-muted'
                    }`}
                  >
                    <span
                      className={`font-mono text-accent transition-opacity duration-150 ease-out ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                      aria-hidden="true"
                    >
                      {'{'}
                    </span>
                    <span>{item.label}</span>
                    <span
                      className={`font-mono text-accent transition-opacity duration-150 ease-out ${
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
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-gutter-sm inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent text-on-accent font-body text-label-lg text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <span>Let&apos;s Connect</span>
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
