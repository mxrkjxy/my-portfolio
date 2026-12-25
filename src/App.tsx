import { useTheme } from './hooks/useTheme';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProfileSection } from './components/ProfileSection';
import { ServicesSection } from './components/ServicesSection';
import { ToolsSection } from './components/ToolsSection';
import { WorkSection } from './components/WorkSection';
import { useLogoBraces } from './hooks/useLogoBraces';
import { useScrollSpy } from './hooks/useScrollSpy';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const { activeNav, showBackToTop, lockNavTo, scrollToTop } = useScrollSpy();
  const logoBraces = useLogoBraces();

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen flex flex-col transition-colors duration-state-change">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded focus:bg-accent focus:text-on-accent focus:font-body focus:text-label-lg focus:outline-none focus:ring-2 focus:ring-primary"
      >
        Skip to main content
      </a>

      <Header
        braces={logoBraces}
        activeNav={activeNav}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onSelectNav={lockNavTo}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <HeroSection onSelectNav={lockNavTo} />
        <ProfileSection />
        <ServicesSection />
        <ToolsSection />
        <WorkSection />
        <ContactSection />
      </main>

      <Footer
        braces={logoBraces}
        showBackToTop={showBackToTop}
        onSelectNav={lockNavTo}
        onScrollToTop={scrollToTop}
      />
    </div>
  );
}
