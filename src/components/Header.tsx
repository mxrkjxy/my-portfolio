import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, NavSectionId } from '../data/portfolio';
import { LogoBraceState } from '../hooks/useLogoBraces';
import { LogoMark } from './LogoMark';

interface HeaderProps {
  braces: LogoBraceState;
  activeNav: NavSectionId;
  isDark: boolean;
  onToggleTheme: () => void;
  onSelectNav: (section: NavSectionId) => void;
}

export function Header({
  braces,
  activeNav,
  isDark,
  onToggleTheme,
  onSelectNav,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [squeezingId, setSqueezingId] = useState<NavSectionId | null>(null);
  const squeezeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  const triggerSqueeze = (id: NavSectionId) => {
    setSqueezingId(null);
    window.requestAnimationFrame(() => {
      setSqueezingId(id);
      if (squeezeTimerRef.current !== null) {
        window.clearTimeout(squeezeTimerRef.current);
      }
      squeezeTimerRef.current = window.setTimeout(() => {
        setSqueezingId(null);
      }, 300);
    });
  };

  useEffect(() => {
    return () => {
      if (squeezeTimerRef.current !== null) {
        window.clearTimeout(squeezeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    const onDocClick = (e: MouseEvent) => {
      if (
        mobileOpen &&
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setMobileOpen(false);
      }
    };
    const mq = window.matchMedia?.('(min-width: 768px)');
    const onMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches && mobileOpen) {
        setMobileOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onDocClick);
    mq?.addEventListener?.('change', onMediaChange);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onDocClick);
      mq?.removeEventListener?.('change', onMediaChange);
    };
  }, [mobileOpen]);

  const handleNavClick = (id: NavSectionId) => {
    onSelectNav(id);
    triggerSqueeze(id);
    setMobileOpen(false);
  };

  const themeLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 bg-surface border-b border-outline-variant transition-colors duration-state-change"
      >
        <div className="max-w-6xl mx-auto px-page-margin h-20 flex items-center justify-between md:gap-4 lg:gap-gutter-lg">
          <LogoMark braces={braces} onClick={() => onSelectNav('home')} />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center md:gap-1.5 lg:gap-gutter-md"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              const isSqueezing = squeezingId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => handleNavClick(item.id)}
                  className={`nav-link whitespace-nowrap shrink-0 inline-flex items-baseline gap-0.5 font-body text-label-lg py-1 md:px-0.5 lg:px-1 transition-colors duration-state-change ease-state-change hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent rounded ${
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
              className="md:ml-1.5 lg:ml-0 inline-flex items-center justify-center w-10 h-10 shrink-0 rounded border border-outline-variant bg-surface-card text-primary transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent"
            >
              {isDark ? (
                <Sun className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Moon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>

            <a
              href="#contact"
              onClick={() => onSelectNav('contact')}
              className="md:ml-2 lg:ml-0 whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-gutter-sm md:px-3.5 lg:px-5 py-2.5 rounded bg-accent text-on-accent font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-accent-soft-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              Let&apos;s Connect
            </a>
          </nav>

          {/* Mobile Controls: Theme Toggle & Menu Toggle */}
          <div className="flex items-center gap-gutter-sm md:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="inline-flex items-center justify-center w-11 h-11 touch-manipulation rounded border border-outline-variant bg-surface-card text-primary transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent"
            >
              {isDark ? (
                <Sun className="w-5 h-5 pointer-events-none" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Moon className="w-5 h-5 pointer-events-none" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMobileOpen((prev) => !prev);
              }}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex items-center justify-center w-11 h-11 touch-manipulation rounded border border-outline-variant bg-surface-card text-primary transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent"
            >
              {mobileOpen ? (
                <X className="w-5 h-5 pointer-events-none" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5 pointer-events-none" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            onClick={(e) => e.stopPropagation()}
            className="md:hidden absolute inset-x-0 top-full z-50 bg-surface-card border-t border-b border-outline-variant px-page-margin py-gutter-lg shadow-lg max-h-[calc(100vh-5rem)] overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-xs">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id;
                const isSqueezing = squeezingId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => handleNavClick(item.id)}
                    className={`nav-link w-full min-h-[44px] flex items-baseline gap-0.5 font-body text-body-md px-3 py-2.5 rounded hover:bg-surface-container hover:text-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent ${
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
                onClick={() => handleNavClick('contact')}
                className="mt-gutter-sm inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent text-on-accent font-body text-label-lg text-center hover:bg-accent-soft-light transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card"
              >
                Let&apos;s Connect
              </a>
            </nav>
          </div>
        )}
      </header>

      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 top-20 z-40 bg-black/60 md:hidden"
        />
      )}
    </>
  );
}
