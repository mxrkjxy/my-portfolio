import { useCallback, useEffect, useState } from 'react';
import { type BraceState } from './components/AnimatedLogo';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { StorySection } from './components/StorySection';
import { ToolsSection } from './components/ToolsSection';
import { WorkSection } from './components/WorkSection';
import {
  FAVICON_DARK,
  FAVICON_LIGHT,
  TRACKED_SECTIONS,
  type NavSectionId,
} from './data/portfolio';

const BRACE_PAIRS: [string, string][] = [
  ['<', '/>'],
  ['{', '}'],
  ['[', ']'],
  ['(', ')'],
];

const GLITCH_FRAMES: [string, string][] = [
  ['/', '//'],
  [':', '::'],
  ['|', '||'],
  ['#', '/>'],
  ['{', ']'],
  ['[', '}'],
];

const THEME_STORAGE_KEY = 'mjc-portfolio-theme';

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [brace, setBrace] = useState<BraceState>({ open: '<', close: '/>', opacity: 1 });

  // Sync theme class on <html>, favicon, and localStorage
  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);

    const faviconEl = document.getElementById('site-favicon');
    if (faviconEl) {
      faviconEl.setAttribute('href', isDark ? FAVICON_DARK : FAVICON_LIGHT);
    }

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  // Scroll-spy active section & back-to-top button visibility
  useEffect(() => {
    let ticking = false;

    const updateScrollUI = () => {
      setShowBackToTop(window.scrollY > 400);

      let nextNav: NavSectionId = 'home';
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        nextNav = 'contact';
      } else {
        for (const section of TRACKED_SECTIONS) {
          const el = document.getElementById(section.id);
          if (el && el.getBoundingClientRect().top <= 120) {
            nextNav = section.nav;
          }
        }
      }
      setActiveSection(nextNav);
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollUI();
          ticking = false;
        });
        ticking = true;
      }
    };

    updateScrollUI();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Animated <MJC/> logo brace cycling with glitch burst
  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    let cancelled = false;
    let timerId: number | undefined;
    let currentBraceIdx = 0;

    const runGlitchBurst = () => {
      if (cancelled) return;
      let nextIdx = currentBraceIdx;
      while (nextIdx === currentBraceIdx) {
        nextIdx = Math.floor(Math.random() * BRACE_PAIRS.length);
      }
      currentBraceIdx = nextIdx;
      const steps = 3 + Math.floor(Math.random() * 3);
      let step = 0;

      const tick = () => {
        if (cancelled) return;
        if (step < steps) {
          const frame = GLITCH_FRAMES[Math.floor(Math.random() * GLITCH_FRAMES.length)];
          const opacity = Math.random() < 0.45 ? 0.35 : 1;
          setBrace({ open: frame[0], close: frame[1], opacity });
          step += 1;
          timerId = window.setTimeout(tick, 40 + Math.floor(Math.random() * 50));
        } else {
          setBrace({
            open: BRACE_PAIRS[nextIdx][0],
            close: BRACE_PAIRS[nextIdx][1],
            opacity: 1,
          });
          timerId = window.setTimeout(runGlitchBurst, 1400 + Math.floor(Math.random() * 2200));
        }
      };

      tick();
    };

    timerId = window.setTimeout(runGlitchBurst, 1600);
    return () => {
      cancelled = true;
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const handleBackToTop = useCallback(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, []);

  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded focus:bg-accent focus:text-on-accent focus:font-body focus:text-label-lg focus:outline-none focus:ring-2 focus:ring-primary"
      >
        Skip to main content
      </a>

      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        activeSection={activeSection}
        brace={brace}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero />
        <StorySection />
        <ServicesSection />
        <ToolsSection />
        <WorkSection />
        <ContactSection />
      </main>

      <Footer
        brace={brace}
        showBackToTop={showBackToTop}
        onBackToTop={handleBackToTop}
      />
    </div>
  );
}
