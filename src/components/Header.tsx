import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, type NavSectionId } from '../data/portfolio';
import { AnimatedLogo, type BraceState } from './AnimatedLogo';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  activeSection: NavSectionId;
  brace: BraceState;
}

export function Header({ theme, onToggleTheme, activeSection, brace }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const isDark = theme === 'dark';
  const themeLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-page-margin h-20 flex items-center justify-between md:gap-4 lg:gap-gutter-lg">
        <AnimatedLogo brace={brace} />

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center md:gap-2 lg:gap-gutter-md"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className={`whitespace-nowrap shrink-0 inline-flex items-baseline gap-0.5 font-body text-label-lg py-1 px-1 hover:text-primary transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent rounded ${
                  isActive ? 'text-primary' : 'text-on-surface-muted'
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
            className="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded border border-outline-variant bg-surface-card text-primary transition-colors duration-150 ease-out hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            className="whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-gutter-sm md:px-3.5 lg:px-5 py-2.5 rounded bg-accent text-on-accent font-body text-label-lg transition-colors duration-150 ease-out hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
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
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant bg-surface-card text-primary transition-colors duration-150 ease-out hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant bg-surface-card text-primary transition-colors duration-150 ease-out hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-surface-card border-t border-outline-variant px-page-margin py-gutter-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-md">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`font-body text-body-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent rounded ${
                    isActive ? 'text-primary font-medium' : 'text-on-surface'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent text-on-accent font-body text-label-lg text-center transition-colors duration-150 ease-out hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-card"
            >
              Let&apos;s Connect
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
