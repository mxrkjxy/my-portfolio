import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from '../data/portfolio';
import { GlitchLogo, type BraceState } from './GlitchLogo';

interface HeaderProps {
  activeSection: string;
  theme: 'light' | 'dark';
  braces: BraceState;
  onToggleTheme: () => void;
  onNavSelect: (sectionId: string) => void;
}

export function Header({
  activeSection,
  theme,
  braces,
  onToggleTheme,
  onNavSelect,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [squeezingId, setSqueezingId] = useState<string | null>(null);
  const squeezeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  const isDark = theme === 'dark';
  const themeLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  const themeIcon = isDark ? 'light_mode' : 'dark_mode';

  useEffect(() => {
    return () => {
      if (squeezeTimerRef.current !== null) {
        window.clearTimeout(squeezeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    }

    const mdQuery = window.matchMedia ? window.matchMedia('(min-width: 768px)') : null;
    function handleResize(event: MediaQueryListEvent) {
      if (event.matches) {
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    if (mdQuery?.addEventListener) {
      mdQuery.addEventListener('change', handleResize);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      if (mdQuery?.removeEventListener) {
        mdQuery.removeEventListener('change', handleResize);
      }
    };
  }, [mobileMenuOpen]);

  function triggerNavClick(sectionId: string) {
    onNavSelect(sectionId);
    setSqueezingId(null);
    if (squeezeTimerRef.current !== null) {
      window.clearTimeout(squeezeTimerRef.current);
    }
    window.requestAnimationFrame(() => {
      setSqueezingId(sectionId);
      squeezeTimerRef.current = window.setTimeout(() => {
        setSqueezingId(null);
      }, 300);
    });
  }

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 bg-surface dark:bg-dark-surface border-b border-outline-variant dark:border-dark-outline-variant"
      >
        <div className="max-w-6xl mx-auto px-page-margin h-20 flex items-center justify-between md:gap-4 lg:gap-gutter-lg">
          <GlitchLogo
            braces={braces}
            onNavigate={() => {
              onNavSelect('home');
              setMobileMenuOpen(false);
            }}
          />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center md:gap-1.5 lg:gap-gutter-md"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              const isSqueezing = squeezingId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => triggerNavClick(item.id)}
                  className={`nav-link ${isSqueezing ? 'is-squeezing' : ''} whitespace-nowrap shrink-0 inline-flex items-baseline gap-0.5 font-body text-label-lg py-1 md:px-0.5 lg:px-1 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent rounded ${
                    isActive
                      ? 'text-primary dark:text-dark-primary'
                      : 'text-on-surface-muted dark:text-dark-on-surface-muted hover:text-primary dark:hover:text-dark-primary'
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
                  <span className="nav-label">{item.label}</span>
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
              type="button"
              onClick={onToggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="md:ml-1.5 lg:ml-0 inline-flex items-center justify-center w-10 h-10 shrink-0 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-card dark:bg-dark-surface-card text-primary dark:text-dark-primary transition-colors duration-state-change ease-state-change hover:bg-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {themeIcon}
              </span>
            </button>

            <a
              href="#contact"
              onClick={() => onNavSelect('contact')}
              className="md:ml-2 lg:ml-0 whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-gutter-sm md:px-3.5 lg:px-5 py-2.5 rounded bg-accent text-on-accent font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-accent-soft dark:hover:bg-dark-accent-soft dark:hover:text-dark-on-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent focus-visible:ring-offset-2"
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
              className="inline-flex items-center justify-center w-11 h-11 touch-manipulation rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-card dark:bg-dark-surface-card text-primary dark:text-dark-primary transition-colors duration-state-change ease-state-change hover:bg-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-title-lg pointer-events-none"
                aria-hidden="true"
              >
                {themeIcon}
              </span>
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
              className="inline-flex items-center justify-center w-11 h-11 touch-manipulation rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-card dark:bg-dark-surface-card text-primary dark:text-dark-primary transition-colors duration-state-change ease-state-change hover:bg-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent cursor-pointer"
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
            onClick={(e) => e.stopPropagation()}
            className="md:hidden absolute inset-x-0 top-full z-50 bg-surface-card dark:bg-dark-surface-card border-t border-b border-outline-variant dark:border-dark-outline-variant px-page-margin py-gutter-lg shadow-lg max-h-[calc(100vh-5rem)] overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-xs">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                const isSqueezing = squeezingId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => {
                      triggerNavClick(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`nav-link ${isSqueezing ? 'is-squeezing' : ''} w-full min-h-[44px] flex items-baseline gap-0.5 font-body text-body-md px-3 py-2.5 rounded hover:bg-surface-container dark:hover:bg-dark-surface-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent ${
                      isActive
                        ? 'text-primary dark:text-dark-primary'
                        : 'text-on-surface-muted dark:text-dark-on-surface-muted hover:text-primary dark:hover:text-dark-primary'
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
                    <span className="nav-label">{item.label}</span>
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
                href="#contact"
                onClick={() => {
                  onNavSelect('contact');
                  setMobileMenuOpen(false);
                }}
                className="mt-gutter-sm inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent text-on-accent font-body text-label-lg text-center hover:bg-accent-soft dark:hover:bg-dark-accent-soft dark:hover:text-dark-on-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent focus-visible:ring-offset-2"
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
