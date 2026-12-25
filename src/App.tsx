import { useCallback, useEffect, useRef, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { BraceState } from './components/GlitchLogo';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProfileSection } from './components/ProfileSection';
import { ResumeModal } from './components/ResumeModal';
import { ServicesSection } from './components/ServicesSection';
import { ToolsSection } from './components/ToolsSection';
import { WorkSection } from './components/WorkSection';
import { FAVICON_DARK, FAVICON_LIGHT, TRACKED_SECTIONS } from './data/portfolio';

const THEME_STORAGE_KEY = 'mjc-theme';

const BRACE_PAIRS: Array<[string, string]> = [
  ['<', '/>'],
  ['{', '}'],
  ['[', ']'],
  ['(', ')'],
];

const GLITCH_FRAMES: Array<[string, string]> = [
  ['/', '//'],
  [':', '::'],
  ['|', '||'],
  ['#', '/>'],
  ['{', ']'],
  ['[', '}'],
];

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage?.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [userOverrodeTheme, setUserOverrodeTheme] = useState<boolean>(() => {
    try {
      const saved = window.localStorage?.getItem(THEME_STORAGE_KEY);
      return saved === 'dark' || saved === 'light';
    } catch {
      return false;
    }
  });
  const [activeSection, setActiveSection] = useState<string>('home');
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [braces, setBraces] = useState<BraceState>({
    open: '<',
    close: '/>',
    opacity: 1,
  });

  const lockedNavRef = useRef<string | null>(null);
  const navLockTimerRef = useRef<number | null>(null);
  const navLockMaxTimerRef = useRef<number | null>(null);

  // Sync <html> .dark class and favicon whenever theme changes
  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);

    const faviconEl = document.getElementById('site-favicon') as HTMLLinkElement | null;
    if (faviconEl) {
      faviconEl.href = isDark ? FAVICON_DARK : FAVICON_LIGHT;
    }
  }, [theme]);

  // Listen to OS theme preference when user hasn't manually toggled
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq?.addEventListener) return;

    function handleSchemeChange(event: MediaQueryListEvent) {
      if (!userOverrodeTheme) {
        setTheme(event.matches ? 'dark' : 'light');
      }
    }

    mq.addEventListener('change', handleSchemeChange);
    return () => mq.removeEventListener('change', handleSchemeChange);
  }, [userOverrodeTheme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      setUserOverrodeTheme(true);
      try {
        window.localStorage?.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  }, []);

  const clearNavScrollLock = useCallback(() => {
    lockedNavRef.current = null;
    if (navLockTimerRef.current !== null) {
      window.clearTimeout(navLockTimerRef.current);
      navLockTimerRef.current = null;
    }
    if (navLockMaxTimerRef.current !== null) {
      window.clearTimeout(navLockMaxTimerRef.current);
      navLockMaxTimerRef.current = null;
    }
  }, []);

  const updateScrollUI = useCallback(() => {
    setShowBackToTop(window.scrollY > 400);

    if (lockedNavRef.current !== null) {
      return;
    }

    let nextActive = 'home';
    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 24
    ) {
      nextActive = 'contact';
    } else {
      for (const section of TRACKED_SECTIONS) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= 120) {
          nextActive = section.nav;
        }
      }
    }
    setActiveSection(nextActive);
  }, []);

  const scheduleNavLockRelease = useCallback(
    (delay = 180) => {
      if (navLockTimerRef.current !== null) {
        window.clearTimeout(navLockTimerRef.current);
      }
      navLockTimerRef.current = window.setTimeout(() => {
        clearNavScrollLock();
        updateScrollUI();
      }, delay);
    },
    [clearNavScrollLock, updateScrollUI],
  );

  const lockNavScrollTo = useCallback(
    (sectionKey: string) => {
      lockedNavRef.current = sectionKey;
      setActiveSection(sectionKey);
      scheduleNavLockRelease(220);
      if (navLockMaxTimerRef.current !== null) {
        window.clearTimeout(navLockMaxTimerRef.current);
      }
      navLockMaxTimerRef.current = window.setTimeout(() => {
        clearNavScrollLock();
        updateScrollUI();
      }, 2500);
    },
    [clearNavScrollLock, scheduleNavLockRelease, updateScrollUI],
  );

  // Scroll spy and Back to Top visibility
  useEffect(() => {
    let ticking = false;

    function handleScroll() {
      if (lockedNavRef.current !== null) {
        scheduleNavLockRelease(180);
      }
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollUI();
          ticking = false;
        });
        ticking = true;
      }
    }

    function handleScrollEnd() {
      if (lockedNavRef.current !== null) {
        clearNavScrollLock();
        updateScrollUI();
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('scrollend', handleScrollEnd, { passive: true });
    updateScrollUI();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scrollend', handleScrollEnd);
      clearNavScrollLock();
    };
  }, [clearNavScrollLock, scheduleNavLockRelease, updateScrollUI]);

  // Animated <MJC/> glitch brace loop (respects prefers-reduced-motion)
  useEffect(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    let cancelled = false;
    let timerId: number | null = null;
    let currentIdx = 0;

    function runGlitchBurst() {
      if (cancelled) return;
      let nextIdx = currentIdx;
      while (nextIdx === currentIdx) {
        nextIdx = Math.floor(Math.random() * BRACE_PAIRS.length);
      }
      currentIdx = nextIdx;
      const steps = 3 + Math.floor(Math.random() * 3);
      let step = 0;

      function tick() {
        if (cancelled) return;
        if (step < steps) {
          const frame = GLITCH_FRAMES[Math.floor(Math.random() * GLITCH_FRAMES.length)];
          const opacity = Math.random() < 0.45 ? 0.35 : 1;
          setBraces({ open: frame[0], close: frame[1], opacity });
          step += 1;
          timerId = window.setTimeout(tick, 40 + Math.floor(Math.random() * 50));
        } else {
          setBraces({
            open: BRACE_PAIRS[nextIdx][0],
            close: BRACE_PAIRS[nextIdx][1],
            opacity: 1,
          });
          timerId = window.setTimeout(
            runGlitchBurst,
            1400 + Math.floor(Math.random() * 2200),
          );
        }
      }

      tick();
    }

    timerId = window.setTimeout(runGlitchBurst, 1600);

    return () => {
      cancelled = true;
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
    };
  }, []);

  function handleBackToTop() {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    lockNavScrollTo('home');
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  return (
    <div className="bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface font-body antialiased min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded focus:bg-accent focus:text-on-accent focus:font-body focus:text-label-lg focus:outline-none focus:ring-2 focus:ring-primary"
      >
        Skip to main content
      </a>

      <Header
        activeSection={activeSection}
        theme={theme}
        braces={braces}
        onToggleTheme={handleToggleTheme}
        onNavSelect={lockNavScrollTo}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <HeroSection
          onNavigateContact={() => lockNavScrollTo('contact')}
          onOpenResume={() => setResumeOpen(true)}
        />
        <ProfileSection />
        <ServicesSection />
        <ToolsSection />
        <WorkSection />
        <ContactSection />
      </main>

      <Footer braces={braces} onNavSelect={lockNavScrollTo} />

      <button
        type="button"
        onClick={handleBackToTop}
        aria-label="Back to top"
        title="Back to top"
        className={`${
          showBackToTop ? 'inline-flex' : 'hidden'
        } fixed bottom-6 right-6 z-40 items-center justify-center w-11 h-11 rounded-full bg-surface-card dark:bg-dark-surface-card text-primary dark:text-dark-primary border border-outline-variant dark:border-dark-outline-variant shadow-sm transition-colors duration-state-change ease-state-change hover:bg-surface-container dark:hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer`}
      >
        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
          arrow_upward
        </span>
      </button>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
