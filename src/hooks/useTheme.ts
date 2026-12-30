import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

export type ThemeMode = 'light' | 'dark';

export interface ThemeToggleOrigin {
  x: number;
  y: number;
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (updateCallback: () => void) => {
    ready: Promise<void>;
  };
};

const THEME_STORAGE_KEY = 'mjc-theme';

const DARK_FAVICON =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IntNfSBmYXZpY29uIj4KICA8c3R5bGU+CiAgICAuYmd7ZmlsbDojMTcxNTFCO3N0cm9rZTojMzIyQzNCO3N0cm9rZS13aWR0aDoyfQogICAgLmJ7ZmlsbDojQzRBMUZGO3N0cm9rZTojQzRBMUZGO3N0cm9rZS13aWR0aDoxODtzdHJva2UtbGluZWpvaW46cm91bmR9CiAgICAubXtmaWxsOiNGM0YwRjg7c3Ryb2tlOiNGM0YwRjg7c3Ryb2tlLXdpZHRoOjE4O3N0cm9rZS1saW5lam9pbjpyb3VuZH0KICA8L3N0eWxlPgogIDxyZWN0IGNsYXNzPSJiZyIgeD0iMS4wIiB5PSIxLjAiIHdpZHRoPSI2MiIgaGVpZ2h0PSI2MiIgcng9IjE0IiAvPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMyIDMyKSBzY2FsZSgwLjAzODUgLTAuMDM4NSkgdHJhbnNsYXRlKC05MTggLTM1MCkiPgogICAgPHBhdGggY2xhc3M9ImIiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ0IDApIiBkPSJNMzU4IC0xNTZRMzEzIC0xNTYgMjg0LjUgLTEyNy41UTI1NiAtOTkgMjU2IC01NFYyNDlRMjU2IDI3OCAyMjkgMjc4SDE2NlY0MjJIMjI5UTI1NiA0MjIgMjU2IDQ1MVY3NTRRMjU2IDc5OSAyODQuNSA4MjcuNVEzMTMgODU2IDM1OCA4NTZINDkwVjczNkg0MDlRMzgyIDczNiAzODIgNzA2VjQzN1EzODIgNDAzIDM2MC41IDM4MS4wUTMzOSAzNTkgMzA0IDM1OUgyOThWMzQxSDMwNFEzMzkgMzQxIDM2MC41IDMxOS4wUTM4MiAyOTcgMzgyIDI2M1YtNlEzODIgLTM2IDQwOSAtMzZINDkwVi0xNTZaIiAvPgogICAgPHBhdGggY2xhc3M9Im0iIHRyYW5zZm9ybT0idHJhbnNsYXRlKDYxMiAwKSIgZD0iTTIyIDBWNzAwSDI1NEwyOTQgMTc0VjcySDMxOFYxNzRMMzU4IDcwMEg1OTBWMEg0NzBWNDY4TDQ4MiA2MjhINDU4TDQwNiAwSDIwOEwxNTQgNjI4SDEzMEwxNDIgNDY4VjBaIiAvPgogICAgPHBhdGggY2xhc3M9ImIiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDExODAgMCkiIGQ9Ik0xMjIgLTE1NlYtMzZIMjAzUTIzMCAtMzYgMjMwIC02VjI2M1EyMzAgMjk3IDI1MS41IDMxOS4wUTI3MyAzNDEgMzA4IDM0MUgzMTRWMzU5SDMwOFEyNzMgMzU5IDI1MS41IDM4MS4wUTIzMCA0MDMgMjMwIDQzN1Y3MDZRMjMwIDczNiAyMDMgNzM2SDEyMlY4NTZIMjU0UTI5OSA4NTYgMzI3LjUgODI3LjVRMzU2IDc5OSAzNTYgNzU0VjQ1MVEzNTYgNDIyIDM4MyA0MjJINDQ2VjI3OEgzODNRMzU2IDI3OCAzNTYgMjQ5Vi01NFEzNTYgLTk5IDMyNy41IC0xMjcuNVEyOTkgLTE1NiAyNTQgLTE1NloiIC8+CiAgPC9nPgo8L3N2Zz4K';

const LIGHT_FAVICON =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IntNfSBmYXZpY29uIj4KICA8c3R5bGU+CiAgICAuYmd7ZmlsbDojRkFGOEZDO3N0cm9rZTojQ0ZDOURBO3N0cm9rZS13aWR0aDoyfQogICAgLmJ7ZmlsbDojN0MzQUVEO3N0cm9rZTojN0MzQUVEO3N0cm9rZS13aWR0aDoxODtzdHJva2UtbGluZWpvaW46cm91bmR9CiAgICAubXtmaWxsOiMxQzE3MjM7c3Ryb2tlOiMxQzE3MjM7c3Ryb2tlLXdpZHRoOjE4O3N0cm9rZS1saW5lam9pbjpyb3VuZH0KICAgIEBtZWRpYSAocHJlZmVycy1jb2xvci1zY2hlbWU6ZGFyayl7CiAgICAgIC5iZ3tmaWxsOiMxNzE1MUI7c3Ryb2tlOiMzMjJDM0J9CiAgICAgIC5ie2ZpbGw6I0M0QTFGRjtzdHJva2U6I0M0QTFGRn0KICAgICAgLm17ZmlsbDojRjNGMEY4O3N0cm9rZTojRjNGMEY4fQogICAgfQogIDwvc3R5bGU+CiAgPHJlY3QgY2xhc3M9ImJnIiB4PSIxLjAiIHk9IjEuMCIgd2lkdGg9IjYyIiBoZWlnaHQ9IjYyIiByeD0iMTQiIC8+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzIgMzIpIHNjYWxlKDAuMDM4NSAtMC4wMzg1KSB0cmFuc2xhdGUoLTkxOCAtMzUwKSI+CiAgICA8cGF0aCBjbGFzcz0iYiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDQgMCkiIGQ9Ik0zNTggLTE1NlEzMTMgLTE1NiAyODQuNSAtMTI3LjVRMjU2IC05OSAyNTYgLTU0VjI0OVEyNTYgMjc4IDIyOSAyNzhIMTY2VjQyMkgyMjlRMjU2IDQyMiAyNTYgNDUxVjc1NFEyNTYgNzk5IDI4NC41IDgyNy41UTMxMyA4NTYgMzU4IDg1Nkg0OTBWNzM2SDQwOVEzODIgNzM2IDM4MiA3MDZWNDM3UTM4MiA0MDMgMzYwLjUgMzgxLjBRMzM5IDM1OSAzMDQgMzU5SDI5OFYzNDFIMzA0UTMzOSAzNDEgMzYwLjUgMzE5LjBRMzgyIDI5NyAzODIgMjYzVi02UTM4MiAtMzYgNDA5IC0zNkg0OTBWLTE1NloiIC8+CiAgICA8cGF0aCBjbGFzcz0ibSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjEyIDApIiBkPSJNMjIgMFY3MDBIMjU0TDI5NCAxNzRWNzJIMzE4VjE3NEwzNTggNzAwSDU5MFYwSDQ3MFY0NjhMNDgyIDYyOEg0NThMNDA2IDBIMjA4TDE1NCA2MjhIMTMwTDE0MiA0NjhWMFoiIC8+CiAgICA8cGF0aCBjbGFzcz0iYiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTE4MCAwKSIgZD0iTTEyMiAtMTU2Vi0zNkgyMDNRMjMwIC0zNiAyMzAgLTZWMjYzUTIzMCAyOTcgMjUxLjUgMzE5LjBRMjczIDM0MSAzMDggMzQxSDMxNFYzNTlIMzA4UTI3MyAzNTkgMjUxLjUgMzgxLjBRMjMwIDQwMyAyMzAgNDM3VjcwNlEyMzAgNzM2IDIwMyA3MzZIMTIyVjg1NkgyNTRRMjk5IDg1NiAzMjcuNSA4MjcuNVEzNTYgNzk5IDM1NiA3NTRWNDUxUTM1NiA0MjIgMzgzIDQyMkg0NDZWMjc4SDM4M1EzNTYgMjc4IDM1NiAyNDlWLTU0UTM1NiAtOTkgMzI3LjUgLTEyNy41UTI5OSAtMTU2IDI1NCAtMTU2WiIgLz4KICA8L2c+Cjwvc3ZnPgo=';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function setBrowserThemeColor(color: string) {
  if (typeof document === 'undefined') return;
  const existing = document.querySelectorAll('meta[name="theme-color"]');
  existing.forEach((node) => node.remove());

  const meta = document.createElement('meta');
  meta.id = 'theme-color-meta';
  meta.name = 'theme-color';
  meta.content = color;
  document.head.appendChild(meta);

  document.documentElement.style.backgroundColor = color;
  if (document.body) {
    document.body.style.backgroundColor = color;
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';

    const faviconEl = document.getElementById('site-favicon');
    if (faviconEl) {
      faviconEl.setAttribute('href', isDark ? DARK_FAVICON : LIGHT_FAVICON);
    }
  }, [theme]);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      try {
        const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (saved === 'light' || saved === 'dark') return;
      } catch {
        // Ignore storage errors
      }
      setTheme(e.matches ? 'dark' : 'light');
    };
    if (mq.addEventListener) {
      mq.addEventListener('change', handleChange);
      return () => mq.removeEventListener('change', handleChange);
    }
  }, []);

  const toggleTheme = useCallback(
    (origin?: ThemeToggleOrigin) => {
      const next: ThemeMode = theme === 'light' ? 'dark' : 'light';
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }

      const reduceMotion =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const vtDoc = document as ViewTransitionDocument;

      if (!origin || reduceMotion || !vtDoc.startViewTransition) {
        setTheme(next);
        return;
      }

      const { x, y } = origin;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = vtDoc.startViewTransition(() => {
        flushSync(() => {
          document.documentElement.classList.toggle('dark', next === 'dark');
          setTheme(next);
        });
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 500,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {
          // Ignore interrupted transitions
        });
    },
    [theme]
  );

  return { theme, toggleTheme };
}
