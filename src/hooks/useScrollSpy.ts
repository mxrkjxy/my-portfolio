import { useEffect, useState } from 'react';
import type { NavSectionId } from '../data/portfolioData';

const TRACKED_SECTIONS: Array<{ id: string; nav: NavSectionId }> = [
  { id: 'home', nav: 'home' },
  { id: 'my-story', nav: 'my-story' },
  { id: 'what-i-do', nav: 'what-i-do' },
  { id: 'tools', nav: 'what-i-do' },
  { id: 'my-work', nav: 'my-work' },
  { id: 'contact', nav: 'contact' },
];

export function useScrollSpy() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    let ticking = false;

    const updateScrollUI = () => {
      setShowBackToTop(window.scrollY > 400);

      let nextActive: NavSectionId = 'home';
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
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

  return { activeSection, showBackToTop };
}
