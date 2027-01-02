import { useEffect } from 'react';

const KEYBOARD_HEIGHT_THRESHOLD_PX = 80;

/**
 * Syncs window.visualViewport height and offsetTop to CSS variables (--vv-height, --vv-offset-top)
 * so the app shell shrinks above mobile virtual keyboards (especially iOS Safari) while keeping
 * the top header and bottom prompt composer fixed in place like a native chat app.
 */
export function useVisualViewport(): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const vv = window.visualViewport;
    if (!vv) return;

    const root = document.documentElement;
    let rafId = 0;

    const syncViewport = () => {
      rafId = 0;
      const heightDiff = window.innerHeight - vv.height;
      const isOffset = vv.offsetTop > 0;
      const isKeyboardLikelyOpen = heightDiff > KEYBOARD_HEIGHT_THRESHOLD_PX || isOffset;

      if (isKeyboardLikelyOpen) {
        root.style.setProperty('--vv-height', `${Math.round(vv.height)}px`);
        root.style.setProperty('--vv-offset-top', `${Math.round(vv.offsetTop)}px`);
        if (heightDiff > KEYBOARD_HEIGHT_THRESHOLD_PX) {
          root.dataset.keyboardOpen = 'true';
        } else {
          delete root.dataset.keyboardOpen;
        }
      } else {
        root.style.removeProperty('--vv-height');
        root.style.removeProperty('--vv-offset-top');
        delete root.dataset.keyboardOpen;
      }
    };

    const scheduleSync = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(syncViewport);
    };

    const handleBlur = () => {
      window.setTimeout(() => {
        const active = document.activeElement;
        const isTextField =
          active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement;
        if (!isTextField) {
          window.scrollTo(0, 0);
        }
        scheduleSync();
      }, 60);
    };

    syncViewport();
    vv.addEventListener('resize', scheduleSync);
    vv.addEventListener('scroll', scheduleSync);
    window.addEventListener('orientationchange', scheduleSync);
    window.addEventListener('focusout', handleBlur);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      vv.removeEventListener('resize', scheduleSync);
      vv.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('orientationchange', scheduleSync);
      window.removeEventListener('focusout', handleBlur);
      root.style.removeProperty('--vv-height');
      root.style.removeProperty('--vv-offset-top');
      delete root.dataset.keyboardOpen;
    };
  }, []);
}
