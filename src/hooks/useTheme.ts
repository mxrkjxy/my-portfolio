import { useCallback, useEffect, useState } from 'react';

export type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'mjc-theme';

const DARK_FAVICON_DATA_URI =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IntNfSBkYXJrIG1vZGUgZmF2aWNvbiI+CiAgPHJlY3QgeD0iMC43NSIgeT0iMC43NSIgd2lkdGg9IjYyLjUiIGhlaWdodD0iNjIuNSIgcng9IjEzLjI1IiBmaWxsPSIjMzAyMDMzIiBzdHJva2U9IiM1MzQxNTUiIHN0cm9rZS13aWR0aD0iMS41IiAvPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMyIDMyKSBzY2FsZSgwLjAzMzI0NSAtMC4wMzMyNDUpIHRyYW5zbGF0ZSgtOTE4IC0zNTApIj4KICAgIDxwYXRoCiAgICAgIGZpbGw9IiNGMkI1NDQiCiAgICAgIGQ9Ik0zNTggLTE1NlEzMTMgLTE1NiAyODQuNSAtMTI3LjVRMjU2IC05OSAyNTYgLTU0VjI0OVEyNTYgMjc4IDIyOSAyNzhIMTY2VjQyMkgyMjlRMjU2IDQyMiAyNTYgNDUxVjc1NFEyNTYgNzk5IDI4NC41IDgyNy41UTMxMyA4NTYgMzU4IDg1Nkg0OTBWNzM2SDQwOVEzODIgNzM2IDM4MiA3MDZWNDM3UTM4MiA0MDMgMzYwLjUgMzgxLjBRMzM5IDM1OSAzMDQgMzU5SDI5OFYzNDFIMzA0UTMzOSAzNDEgMzYwLjUgMzE5LjBRMzgyIDI5NyAzODIgMjYzVi02UTM4MiAtMzYgNDA5IC0zNkg0OTBWLTE1NloiCiAgICAvPgogICAgPHBhdGgKICAgICAgZmlsbD0iI0ZGRkZGRiIKICAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjEyIDApIgogICAgICBkPSJNMjIgMFY3MDBIMjU0TDI5NCAxNzRWNzJIMzE4VjE3NEwzNTggNzAwSDU5MFYwSDQ3MFY0NjhMNDgyIDYyOEg0NThMNDA2IDBIMjA4TDE1NCA2MjhIMTMwTDE0MiA0NjhWMFoiCiAgICAvPgogICAgPHBhdGgKICAgICAgZmlsbD0iI0YyQjU0NCIKICAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTIyNCAwKSIKICAgICAgZD0iTTEyMiAtMTU2Vi0zNkgyMDNRMjMwIC0zNiAyMzAgLTZWMjYzUTIzMCAyOTcgMjUxLjUgMzE5LjBRMjczIDM0MSAzMDggMzQxSDMxNFYzNTlIMzA4UTI3MyAzNTkgMjUxLjUgMzgxLjBRMjMwIDQwMyAyMzAgNDM3VjcwNlEyMzAgNzM2IDIwMyA3MzZIMTIyVjg1NkgyNTRRMjk5IDg1NiAzMjcuNSA4MjcuNVEzNTYgNzk5IDM1NiA3NTRWNDUxUTM1NiA0MjIgMzgzIDQyMkg0NDZWMjc4SDM4M1EzNTYgMjc4IDM1NiAyNDlWLTU0UTM1NiAtOTkgMzI3LjUgLTEyNy41UTI5OSAtMTU2IDI1NCAtMTU2WiIKICAgIC8+CiAgPC9nPgo8L3N2Zz4K';

const LIGHT_FAVICON_DATA_URI =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByb2xlPSJpbWciIGFyaWEtbGFiZWw9IntNfSBmYXZpY29uIj4KICA8c3R5bGU+CiAgICAuZmF2aWNvbi1iZyB7CiAgICAgIGZpbGw6ICNGQUY4RjQ7CiAgICAgIHN0cm9rZTogI0U0RTJERTsKICAgICAgc3Ryb2tlLXdpZHRoOiAxLjU7CiAgICB9CiAgICAuZmF2aWNvbi1icmFjZXMgewogICAgICBmaWxsOiAjRjJCNTQ0OwogICAgfQogICAgLmZhdmljb24tbSB7CiAgICAgIGZpbGw6ICMzMDIwMzM7CiAgICB9CiAgICBAbWVkaWEgKHByZWZlcnMtY29sb3Itc2NoZW1lOiBkYXJrKSB7CiAgICAgIC5mYXZpY29uLWJnIHsKICAgICAgICBmaWxsOiAjMzAyMDMzOwogICAgICAgIHN0cm9rZTogIzUzNDE1NTsKICAgICAgfQogICAgICAuZmF2aWNvbi1tIHsKICAgICAgICBmaWxsOiAjRkZGRkZGOwogICAgICB9CiAgICB9CiAgPC9zdHlsZT4KICA8cmVjdCBjbGFzcz0iZmF2aWNvbi1iZyIgeD0iMC43NSIgeT0iMC43NSIgd2lkdGg9IjYyLjUiIGhlaWdodD0iNjIuNSIgcng9IjEzLjI1IiAvPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMyIDMyKSBzY2FsZSgwLjAzMzI0NSAtMC4wMzMyNDUpIHRyYW5zbGF0ZSgtOTE4IC0zNTApIj4KICAgIDxwYXRoCiAgICAgIGNsYXNzPSJmYXZpY29uLWJyYWNlcyIKICAgICAgZD0iTTM1OCAtMTU2UTMxMyAtMTU2IDI4NC41IC0xMjcuNVEyNTYgLTk5IDI1NiAtNTRWMjQ5UTI1NiAyNzggMjI5IDI3OEgxNjZWNDIySDIyOVEyNTYgNDIyIDI1NiA0NTFWNzU0UTI1NiA3OTkgMjg0LjUgODI3LjVRMzEzIDg1NiAzNTggODU2SDQ5MFY3MzZINDA5UTM4MiA3MzYgMzgyIDcwNlY0MzdRMzgyIDQwMyAzNjAuNSAzODEuMFEzMzkgMzU5IDMwNCAzNTlIMjk4VjM0MUgzMDRRMzM5IDM0MSAzNjAuNSAzMTkuMFEzODIgMjk3IDM4MiAyNjNWLTZRMzgyIC0zNiA0MDkgLTM2SDQ5MFYtMTU2WiIKICAgIC8+CiAgICA8cGF0aAogICAgICBjbGFzcz0iZmF2aWNvbi1tIgogICAgICB0cmFuc2Zvcm09InRyYW5zbGF0ZSg2MTIgMCkiCiAgICAgIGQ9Ik0yMiAwVjcwMEgyNTRMMjk0IDE3NFY3MkgzMThWMTc0TDM1OCA3MDBINTkwVjBINDcwVjQ2OEw0ODIgNjI4SDQ1OEw0MDYgMEgyMDhMMTU0IDYyOEgxMzBMMTQyIDQ2OFYwWiIKICAgIC8+CiAgICA8cGF0aAogICAgICBjbGFzcz0iZmF2aWNvbi1icmFjZXMiCiAgICAgIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEyMjQgMCkiCiAgICAgIGQ9Ik0xMjIgLTE1NlYtMzZIMjAzUTIzMCAtMzYgMjMwIC02VjI2M1EyMzAgMjk3IDI1MS41IDMxOS4wUTI3MyAzNDEgMzA4IDM0MUgzMTRWMzU5SDMwOFEyNzMgMzU5IDI1MS41IDM4MS4wUTIzMCA0MDMgMjMwIDQzN1Y3MDZRMjMwIDczNiAyMDMgNzM2SDEyMlY4NTZIMjU0UTI5OSA4NTYgMzI3LjUgODI3LjVRMzU2IDc5OSAzNTYgNzU0VjQ1MVEzNTYgNDIyIDM4MyA0MjJINDQ2VjI3OEgzODNRMzU2IDI3OCAzNTYgMjQ5Vi01NFEzNTYgLTk5IDMyNy41IC0xMjcuNVEyOTkgLTE1NiAyNTQgLTE1NloiCiAgICAvPgogIDwvZz4KPC9zdmc+Cg==';

function readStoredTheme(): ThemeMode | null {
  try {
    const value = window.localStorage?.getItem(THEME_STORAGE_KEY);
    if (value === 'light' || value === 'dark') {
      return value;
    }
  } catch {
    // Ignore storage access errors in restricted environments.
  }
  return null;
}

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const stored = readStoredTheme();
  if (stored) return stored;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [userOverrode, setUserOverrode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return readStoredTheme() !== null;
  });

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);

    const faviconEl = document.getElementById('site-favicon');
    if (faviconEl) {
      faviconEl.setAttribute('href', isDark ? DARK_FAVICON_DATA_URI : LIGHT_FAVICON_DATA_URI);
    }
  }, [theme]);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (!userOverrode) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    mq.addEventListener?.('change', handleChange);
    return () => mq.removeEventListener?.('change', handleChange);
  }, [userOverrode]);

  const toggleTheme = useCallback(() => {
    setUserOverrode(true);
    setTheme((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : 'light';
      try {
        window.localStorage?.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }, []);

  return { theme, isDark: theme === 'dark', toggleTheme };
}
