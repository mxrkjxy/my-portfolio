/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { useAnimatedBraces } from './components/AnimatedLogo';
import { BackToTop } from './components/BackToTop';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProfileSection } from './components/ProfileSection';
import { ToolsSection } from './components/ToolsSection';
import { WhatIDoSection } from './components/WhatIDoSection';
import { WorkSection } from './components/WorkSection';
import { SITE_META, TRACKED_SECTIONS, type NavSectionKey } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const braces = useAnimatedBraces();

  const [activeNav, setActiveNav] = useState<NavSectionKey>('home');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const lockedNavTargetRef = useRef<NavSectionKey | null>(null);
  const navLockTimerRef = useRef<number | null>(null);
  const navLockMaxTimerRef = useRef<number | null>(null);

  const clearNavScrollLock = useCallback(() => {
    lockedNavTargetRef.current = null;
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

    if (lockedNavTargetRef.current !== null) {
      return;
    }

    let nextNav: NavSectionKey = 'home';
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      nextNav = 'contact';
    } else {
      for (let i = 0; i < TRACKED_SECTIONS.length; i += 1) {
        const el = document.getElementById(TRACKED_SECTIONS[i].id);
        if (el && el.getBoundingClientRect().top <= 120) {
          nextNav = TRACKED_SECTIONS[i].nav;
        }
      }
    }
    setActiveNav(nextNav);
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
    [clearNavScrollLock, updateScrollUI]
  );

  const lockNavScrollTo = useCallback(
    (section: NavSectionKey) => {
      lockedNavTargetRef.current = section;
      setActiveNav(section);
      scheduleNavLockRelease(220);
      if (navLockMaxTimerRef.current !== null) {
        window.clearTimeout(navLockMaxTimerRef.current);
      }
      navLockMaxTimerRef.current = window.setTimeout(() => {
        clearNavScrollLock();
        updateScrollUI();
      }, 2500);
    },
    [clearNavScrollLock, scheduleNavLockRelease, updateScrollUI]
  );

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (lockedNavTargetRef.current !== null) {
        scheduleNavLockRelease(180);
      }
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollUI();
          ticking = false;
        });
        ticking = true;
      }
    };

    const onScrollEnd = () => {
      if (lockedNavTargetRef.current !== null) {
        clearNavScrollLock();
        updateScrollUI();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scrollend', onScrollEnd, { passive: true });
    updateScrollUI();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scrollend', onScrollEnd);
      clearNavScrollLock();
    };
  }, [clearNavScrollLock, scheduleNavLockRelease, updateScrollUI]);

  const handleBackToTop = useCallback(() => {
    const reduceMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    lockNavScrollTo('home');
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [lockNavScrollTo]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded focus:bg-accent focus:text-on-accent focus:font-body focus:text-label-lg focus:outline-none focus:ring-2 focus:ring-primary"
      >
        {SITE_META.skipToContentLabel}
      </a>

      <Header
        activeNav={activeNav}
        onNavClick={lockNavScrollTo}
        theme={theme}
        onToggleTheme={toggleTheme}
        braces={braces}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <HeroSection onNavClick={lockNavScrollTo} />
        <ProfileSection />
        <WhatIDoSection />
        <ToolsSection />
        <WorkSection />
        <ContactSection />
      </main>

      <Footer braces={braces} onNavClick={lockNavScrollTo} />

      <BackToTop visible={showBackToTop} onClick={handleBackToTop} />
    </div>
  );
}
