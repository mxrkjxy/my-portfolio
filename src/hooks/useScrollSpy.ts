import { useCallback, useEffect, useRef, useState } from 'react';
import { NavSectionId, TRACKED_SECTIONS } from '../data/portfolio';

export function useScrollSpy() {
  const [activeNav, setActiveNav] = useState<NavSectionId>('home');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const lockedTargetRef = useRef<NavSectionId | null>(null);
  const lockTimerRef = useRef<number | null>(null);
  const lockMaxTimerRef = useRef<number | null>(null);

  const clearLock = useCallback(() => {
    lockedTargetRef.current = null;
    if (lockTimerRef.current !== null) {
      window.clearTimeout(lockTimerRef.current);
      lockTimerRef.current = null;
    }
    if (lockMaxTimerRef.current !== null) {
      window.clearTimeout(lockMaxTimerRef.current);
      lockMaxTimerRef.current = null;
    }
  }, []);

  const updateScrollUI = useCallback(() => {
    setShowBackToTop(window.scrollY > 400);

    if (lockedTargetRef.current !== null) {
      return;
    }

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
    setActiveNav(nextNav);
  }, []);

  const scheduleLockRelease = useCallback(
    (delay = 180) => {
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
      }
      lockTimerRef.current = window.setTimeout(() => {
        clearLock();
        updateScrollUI();
      }, delay);
    },
    [clearLock, updateScrollUI]
  );

  const lockNavTo = useCallback(
    (section: NavSectionId) => {
      lockedTargetRef.current = section;
      setActiveNav(section);
      scheduleLockRelease(220);
      if (lockMaxTimerRef.current !== null) {
        window.clearTimeout(lockMaxTimerRef.current);
      }
      lockMaxTimerRef.current = window.setTimeout(() => {
        clearLock();
        updateScrollUI();
      }, 2500);
    },
    [clearLock, scheduleLockRelease, updateScrollUI]
  );

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (lockedTargetRef.current !== null) {
        scheduleLockRelease(180);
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
      if (lockedTargetRef.current !== null) {
        clearLock();
        updateScrollUI();
      }
    };

    updateScrollUI();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scrollend', onScrollEnd, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scrollend', onScrollEnd);
      clearLock();
    };
  }, [clearLock, scheduleLockRelease, updateScrollUI]);

  const scrollToTop = useCallback(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    lockNavTo('home');
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [lockNavTo]);

  return { activeNav, showBackToTop, lockNavTo, scrollToTop };
}
