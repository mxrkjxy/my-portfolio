import { useEffect, useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProfileSection } from './components/ProfileSection';
import { ServicesSection } from './components/ServicesSection';
import { ToolsSection } from './components/ToolsSection';
import { WorkSection } from './components/WorkSection';
import { TRACKED_SECTIONS, type NavSectionKey } from './data/portfolio';
import { useLogoBraces } from './hooks/useLogoBraces';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const braces = useLogoBraces();
  const [activeSection, setActiveSection] = useState<NavSectionKey>('home');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    let ticking = false;

    function updateScrollUI() {
      setShowBackToTop(window.scrollY > 400);

      let nextActive: NavSectionKey = 'home';
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        nextActive = 'contact';
      } else {
        for (let i = 0; i < TRACKED_SECTIONS.length; i += 1) {
          const el = document.getElementById(TRACKED_SECTIONS[i].id);
          if (el && el.getBoundingClientRect().top <= 120) {
            nextActive = TRACKED_SECTIONS[i].nav;
          }
        }
      }
      setActiveSection(nextActive);
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollUI();
          ticking = false;
        });
        ticking = true;
      }
    }

    updateScrollUI();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded focus:bg-accent focus:text-on-accent focus:font-body focus:text-label-lg focus:outline-none focus:ring-2 focus:ring-primary"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        braces={braces}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <HeroSection />
        <ProfileSection />
        <ServicesSection />
        <ToolsSection />
        <WorkSection />
        <ContactSection />
      </main>

      <Footer braces={braces} />
      <BackToTop visible={showBackToTop} />
    </div>
  );
}
