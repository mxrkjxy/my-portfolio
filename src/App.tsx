import { useEffect, useState } from 'react';
import { BackToTopButton } from './components/BackToTopButton';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { useGlitchBraces } from './components/GlitchLogo';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { StorySection } from './components/StorySection';
import { ToolsSection } from './components/ToolsSection';
import { WorkSection } from './components/WorkSection';
import {
  FAVICON_DARK,
  FAVICON_LIGHT,
  TRACKED_SECTIONS,
  type NavSectionKey,
} from './data/portfolioData';

const THEME_STORAGE_KEY = 'mjc-portfolio-theme';

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  } catch {
    return false;
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);
  const [activeNav, setActiveNav] = useState<NavSectionKey>('home');
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const brace = useGlitchBraces();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    const faviconEl = document.getElementById('site-favicon');
    if (faviconEl) {
      faviconEl.setAttribute('href', isDark ? FAVICON_DARK : FAVICON_LIGHT);
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  }, [isDark]);

  useEffect(() => {
    let ticking = false;

    const updateScrollUI = () => {
      setShowBackToTop(window.scrollY > 400);

      let nextNav: NavSectionKey = 'home';
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        nextNav = 'contact';
      } else {
        for (const section of TRACKED_SECTIONS) {
          const el = document.getElementById(section.id);
          if (el && el.getBoundingClientRect().top <= 120) {
            nextNav = section.nav;
          }
        }
      }
      setActiveNav((prev) => (prev === nextNav ? prev : nextNav));
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollUI();
          ticking = false;
        });
        ticking = true;
      }
    };

    updateScrollUI();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded focus:bg-accent focus:text-on-accent focus:font-body focus:text-label-lg focus:outline-none focus:ring-2 focus:ring-primary"
      >
        Skip to main content
      </a>

      <Header
        activeNav={activeNav}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        brace={brace}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <HeroSection />
        <StorySection />
        <ServicesSection />
        <ToolsSection />
        <WorkSection />
        <ContactSection />
      </main>

      <Footer brace={brace} />
      <BackToTopButton visible={showBackToTop} />
    </div>
  );
}
