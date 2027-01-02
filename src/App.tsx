/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { useAnimatedBraces } from './components/AnimatedLogo';
import { BackToTop } from './components/BackToTop';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { clearRevealedTurnsForPage, PageRevisitContext } from './components/KiroChatPrimitives';
import { NewWelcomeSection } from './components/NewWelcomeSection';
import { clearRevealedPage, NextSectionLink } from './components/NextSectionLink';
import { PageHeader } from './components/PageHeader';
import { ProfileSection } from './components/ProfileSection';
import { ProjectsSection } from './components/ProjectsSection';
import { PromptComposerDock } from './components/PromptComposerDock';
import { Sidebar } from './components/Sidebar';
import { ToolsSection } from './components/ToolsSection';
import { WhatIDoSection } from './components/WhatIDoSection';
import { NAV_ITEMS, SITE_META, type NavSectionKey } from './data/portfolioData';
import { setBrowserThemeColor, useTheme, type ThemeMode } from './hooks/useTheme';
import { useVisualViewport } from './hooks/useVisualViewport';

const VALID_PAGES = new Set<NavSectionKey>([
  'new',
  'profile',
  'experience',
  'services',
  'tools',
  'projects',
  'contact',
]);

const SUB_ANCHOR_TO_PAGE: Record<string, NavSectionKey> = {
  'track-frontend-dev': 'services',
  'track-engineering-delivery': 'services',
};

const PAGES_WITH_DEFERRED_TURN = new Set<NavSectionKey>([
  'profile',
  'experience',
  'services',
  'tools',
]);

const PAGES_WITH_PROMPT_BOX = new Set<NavSectionKey>([
  'profile',
  'experience',
  'services',
  'tools',
  'projects',
]);

const PAGE_BG_CLASS: Record<NavSectionKey, string> = {
  new: 'bg-surface',
  profile: 'bg-surface-container-low',
  experience: 'bg-surface-container-low',
  services: 'bg-surface-container-low',
  tools: 'bg-surface-container-low',
  projects: 'bg-surface-container-low',
  contact: 'bg-surface',
};

const PAGE_THEME_COLOR: Record<ThemeMode, Record<NavSectionKey, string>> = {
  light: {
    new: '#FAF8FC',
    profile: '#FFFFFF',
    experience: '#FFFFFF',
    services: '#FFFFFF',
    tools: '#FFFFFF',
    projects: '#FFFFFF',
    contact: '#FAF8FC',
  },
  dark: {
    new: '#17151B',
    profile: '#1C1922',
    experience: '#1C1922',
    services: '#1C1922',
    tools: '#1C1922',
    projects: '#1C1922',
    contact: '#17151B',
  },
};

const DRAWER_THEME_COLOR: Record<ThemeMode, string> = {
  light: '#F2EFF7',
  dark: '#211D25',
};

function resolveHash(): { page: NavSectionKey; subAnchor: string | null } {
  if (typeof window === 'undefined') {
    return { page: 'new', subAnchor: null };
  }
  const raw = window.location.hash.replace(/^#/, '').trim();
  if (!raw || raw === 'main-content') {
    return { page: 'new', subAnchor: null };
  }
  if (raw in SUB_ANCHOR_TO_PAGE) {
    return { page: SUB_ANCHOR_TO_PAGE[raw], subAnchor: raw };
  }
  if (VALID_PAGES.has(raw as NavSectionKey)) {
    return { page: raw as NavSectionKey, subAnchor: null };
  }
  return { page: 'new', subAnchor: null };
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  useVisualViewport();
  const braces = useAnimatedBraces();

  const [activePage, setActivePage] = useState<NavSectionKey>(() => resolveHash().page);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarHidden, setSidebarHidden] = useState(false);
  const [expandSidebarSignal, setExpandSidebarSignal] = useState(0);
  const [readyPages, setReadyPages] = useState<Set<NavSectionKey>>(() => new Set());
  const [forceAnimate, setForceAnimate] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const visitedPagesRef = useRef<Set<NavSectionKey>>(new Set());
  const prevPageRef = useRef<NavSectionKey>(activePage);
  const isRevisit = !forceAnimate && visitedPagesRef.current.has(activePage);

  useEffect(() => {
    const prev = prevPageRef.current;
    if (prev !== activePage) {
      visitedPagesRef.current.add(prev);
      prevPageRef.current = activePage;
    }
  }, [activePage]);

  const markPageReady = useCallback((page: NavSectionKey) => {
    setReadyPages((prev) => {
      if (prev.has(page)) return prev;
      const next = new Set(prev);
      next.add(page);
      return next;
    });
  }, []);

  const isPreviousTurnReady =
    isRevisit || !PAGES_WITH_DEFERRED_TURN.has(activePage) || readyPages.has(activePage);

  useEffect(() => {
    const color = mobileMenuOpen
      ? DRAWER_THEME_COLOR[theme]
      : PAGE_THEME_COLOR[theme][activePage];
    setBrowserThemeColor(color);
    const timer = window.setTimeout(() => {
      setBrowserThemeColor(color);
    }, 550);
    return () => window.clearTimeout(timer);
  }, [theme, activePage, mobileMenuOpen]);

  useEffect(() => {
    const label = NAV_ITEMS.find((item) => item.id === activePage)?.label;
    document.title =
      activePage === 'new' || !label
        ? `Portfolio — ${SITE_META.fullName}`
        : `${label} — ${SITE_META.fullName}`;
  }, [activePage]);

  const navigateTo = useCallback(
    (
      section: NavSectionKey,
      subAnchor?: string | null,
      options?: { forceAnimate?: boolean }
    ) => {
      const shouldForceAnimate = Boolean(options?.forceAnimate);
      if (shouldForceAnimate) {
        clearRevealedTurnsForPage(section);
        clearRevealedPage(section);
        setReadyPages((prev) => {
          if (!prev.has(section)) return prev;
          const next = new Set(prev);
          next.delete(section);
          return next;
        });
      }
      setForceAnimate(shouldForceAnimate);
      setActivePage(section);
      setMobileMenuOpen(false);

    if (typeof window !== 'undefined') {
      if (section === 'new' && !subAnchor) {
        if (window.location.hash) {
          window.history.pushState(null, '', window.location.pathname + window.location.search);
        }
      } else {
        const nextHash = subAnchor ? `#${subAnchor}` : `#${section}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash);
        }
      }

      if (subAnchor) {
        window.requestAnimationFrame(() => {
          const target = document.getElementById(subAnchor);
          if (target) {
            const reduceMotion =
              window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
          } else {
            mainRef.current?.scrollTo({ top: 0, behavior: 'auto' });
          }
        });
      } else {
        mainRef.current?.scrollTo({ top: 0, behavior: 'auto' });
      }
    }
  }, []);

  useEffect(() => {
    const { page, subAnchor } = resolveHash();
    setActivePage(page);
    if (window.location.hash === '#new' || window.location.hash === '#home') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    if (subAnchor) {
      window.requestAnimationFrame(() => {
        document.getElementById(subAnchor)?.scrollIntoView({ behavior: 'auto', block: 'start' });
      });
    }

    const onHashChange = () => {
      const resolved = resolveHash();
      setForceAnimate(false);
      setActivePage(resolved.page);
      if (window.location.hash === '#new' || window.location.hash === '#home') {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      if (resolved.subAnchor) {
        window.requestAnimationFrame(() => {
          document
            .getElementById(resolved.subAnchor!)
            ?.scrollIntoView({ behavior: 'auto', block: 'start' });
        });
      } else {
        mainRef.current?.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    const onScroll = () => setShowBackToTop(el.scrollTop > 400);
    el.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener('scroll', onScroll);
  }, [activePage]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setMobileMenuOpen(false);
      }
    };
    if (mq.addEventListener) {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleShowDesktopSidebar = useCallback(() => {
    setSidebarHidden(false);
    setExpandSidebarSignal((prev) => prev + 1);
  }, []);

  const navigateWithLoading = useCallback(
    (section: NavSectionKey, subAnchor?: string | null) => {
      navigateTo(section, subAnchor, { forceAnimate: true });
    },
    [navigateTo]
  );

  const handleBackToTop = useCallback(() => {
    const reduceMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    mainRef.current?.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, []);

  const renderPage = () => {
    switch (activePage) {
      case 'new':
        return <NewWelcomeSection onNavClick={navigateTo} />;
      case 'projects':
        return <ProjectsSection />;
      case 'profile':
        return (
          <ProfileSection
            scrollRootRef={mainRef}
            onTurnComplete={() => markPageReady('profile')}
          />
        );
      case 'experience':
        return (
          <ExperienceSection
            scrollRootRef={mainRef}
            onTurnComplete={() => markPageReady('experience')}
          />
        );
      case 'services':
        return (
          <WhatIDoSection
            scrollRootRef={mainRef}
            onTurnComplete={() => markPageReady('services')}
          />
        );
      case 'tools':
        return (
          <ToolsSection
            scrollRootRef={mainRef}
            onTurnComplete={() => markPageReady('tools')}
          />
        );
      case 'contact':
        return <ContactSection />;
      case 'new':
      default:
        return <NewWelcomeSection onNavClick={navigateTo} />;
    }
  };

  return (
    <div className="app-shell flex flex-row overflow-hidden bg-surface text-on-surface font-body">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-[10px] focus:bg-accent focus:text-on-accent focus:font-body focus:text-label-lg focus:outline-none focus:ring-2 focus:ring-primary"
      >
        {SITE_META.skipToContentLabel}
      </a>

      <Sidebar
        activeNav={activePage}
        onNavClick={navigateTo}
        theme={theme}
        onToggleTheme={toggleTheme}
        braces={braces}
        mobileOpen={mobileMenuOpen}
        onMobileOpen={() => setMobileMenuOpen(true)}
        onMobileClose={() => setMobileMenuOpen(false)}
        hidden={sidebarHidden}
        onHiddenChange={setSidebarHidden}
        expandSignal={expandSidebarSignal}
      />

      <div className="flex-1 min-w-0 md:min-w-[calc(100vw-69px)] lg:min-w-0 h-full min-h-0 flex flex-col overflow-hidden">
        <PageHeader
          activePage={activePage}
          bgClass={PAGE_BG_CLASS[activePage]}
          onConnectClick={() => navigateTo('contact')}
          mobileMenuOpen={mobileMenuOpen}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          showDesktopSidebarToggle={sidebarHidden}
          onShowDesktopSidebar={handleShowDesktopSidebar}
        />

        <div className="relative flex-1 min-h-0 flex flex-col">
          <main
            ref={mainRef}
            id="main-content"
            tabIndex={-1}
            className={`flex-1 min-h-0 overflow-y-auto overflow-x-hidden flex flex-col focus:outline-none ${PAGE_BG_CLASS[activePage]}`}
          >
            <PageRevisitContext.Provider value={isRevisit}>
              <div
                key={activePage}
                className={isRevisit ? 'flex-1 flex flex-col' : 'page-enter flex-1 flex flex-col'}
              >
                {renderPage()}
                {activePage !== 'new' && (
                  <NextSectionLink
                    currentPage={activePage}
                    onNavClick={navigateWithLoading}
                    scrollRootRef={mainRef}
                    enabled={isPreviousTurnReady}
                    showDisclaimer={!PAGES_WITH_PROMPT_BOX.has(activePage)}
                  />
                )}
              </div>
            </PageRevisitContext.Provider>
          </main>

          <BackToTop
            visible={showBackToTop}
            onClick={handleBackToTop}
            raised={activePage === 'new' || PAGES_WITH_PROMPT_BOX.has(activePage)}
          />
        </div>

        {(activePage === 'new' || PAGES_WITH_PROMPT_BOX.has(activePage)) && (
          <PromptComposerDock
            key={activePage}
            mode={activePage === 'new' ? 'cycling' : 'static'}
            activePage={activePage}
            onNavClick={navigateWithLoading}
            variant={activePage === 'new' ? 'new' : 'page'}
          />
        )}
      </div>
    </div>
  );
}
