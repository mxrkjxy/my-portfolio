import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, type NavSectionKey } from '../data/portfolio';
import type { BraceState } from '../hooks/useLogoBraces';
import { LogoMark } from './LogoMark';

interface NavbarProps {
  activeSection: NavSectionKey;
  braces: BraceState;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({
  activeSection,
  braces,
  isDark,
  onToggleTheme,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleDocumentClick(e: MouseEvent) {
      if (
        menuOpen &&
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    }

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleKeyDown);

    const mdQuery =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(min-width: 768px)')
        : null;

    function handleMediaChange(e: MediaQueryListEvent) {
      if (e.matches) {
        setMenuOpen(false);
      }
    }

    if (mdQuery && mdQuery.addEventListener) {
      mdQuery.addEventListener('change', handleMediaChange);
    }

    return () => {
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('keydown', handleKeyDown);
      if (mdQuery && mdQuery.removeEventListener) {
        mdQuery.removeEventListener('change', handleMediaChange);
      }
    };
  }, [menuOpen]);

  const themeLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 bg-surface border-b border-outline-variant"
      >
        <div className="max-w-6xl mx-auto px-page-margin h-20 flex items-center justify-between md:gap-4 lg:gap-gutter-lg">
          <LogoMark braces={braces} />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center md:gap-1.5 lg:gap-gutter-md"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.key;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`whitespace-nowrap shrink-0 inline-flex items-baseline gap-0.5 font-body text-label-lg py-1 md:px-0.5 lg:px-1 transition-colors duration-150 ease-state-change hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent rounded ${
                    isActive ? 'text-primary' : 'text-on-surface-muted'
                  }`}
                >
                  <span
                    className={`font-mono text-accent transition-opacity duration-150 ease-state-change ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  >
                    {'{'}
                  </span>
                  <span>{item.label}</span>
                  <span
                    className={`font-mono text-accent transition-opacity duration-150 ease-state-change ${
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
              className="md:ml-1.5 lg:ml-0 inline-flex items-center justify-center w-10 h-10 shrink-0 rounded border border-outline-variant bg-surface-card text-primary transition-colors duration-150 ease-state-change hover:bg-surface-container cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent"
            >
              {isDark ? (
                <Sun className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Moon className="w-5 h-5" aria-hidden="true" />
              )}
            </button>

            <a
              href="#contact"
              className="md:ml-2 lg:ml-0 whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-gutter-sm md:px-3.5 lg:px-5 py-2.5 rounded bg-accent text-on-accent font-body text-label-lg transition-colors duration-150 ease-state-change hover:bg-accent-soft dark:hover:text-on-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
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
              className="inline-flex items-center justify-center w-11 h-11 touch-manipulation rounded border border-outline-variant bg-surface-card text-primary transition-colors duration-150 ease-state-change hover:bg-surface-container cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent"
            >
              {isDark ? (
                <Sun className="w-5 h-5 pointer-events-none" aria-hidden="true" />
              ) : (
                <Moon className="w-5 h-5 pointer-events-none" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen((prev) => !prev);
              }}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex items-center justify-center w-11 h-11 touch-manipulation rounded border border-outline-variant bg-surface-card text-primary transition-colors duration-150 ease-state-change hover:bg-surface-container cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent"
            >
              {menuOpen ? (
                <X className="w-5 h-5 pointer-events-none" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5 pointer-events-none" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {menuOpen && (
          <div
            id="mobile-nav-drawer"
            onClick={(e) => e.stopPropagation()}
            className="md:hidden absolute inset-x-0 top-full z-50 bg-surface-card border-t border-b border-outline-variant px-page-margin py-gutter-lg shadow-lg max-h-[calc(100vh-5rem)] overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-xs">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.key;
                return (
                  <a
                    key={item.key}
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`w-full min-h-[44px] flex items-baseline gap-0.5 font-body text-body-md px-3 py-2.5 rounded hover:bg-surface-container hover:text-primary transition-colors duration-150 ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent ${
                      isActive ? 'text-primary' : 'text-on-surface-muted'
                    }`}
                  >
                    <span
                      className={`font-mono text-accent transition-opacity duration-150 ease-state-change ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                      aria-hidden="true"
                    >
                      {'{'}
                    </span>
                    <span>{item.label}</span>
                    <span
                      className={`font-mono text-accent transition-opacity duration-150 ease-state-change ${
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
                onClick={() => setMenuOpen(false)}
                className="mt-gutter-sm inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent text-on-accent font-body text-label-lg text-center transition-colors duration-150 ease-state-change hover:bg-accent-soft dark:hover:text-on-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card"
              >
                <span>Let&apos;s Connect</span>
              </a>
            </nav>
          </div>
        )}
      </header>

      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 top-20 z-40 bg-black/60 md:hidden"
        />
      )}
    </>
  );
}
