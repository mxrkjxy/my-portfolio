import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  CONTACT_INFO,
  HEADER_CONTENT,
  NAV_ITEMS,
  SIDEBAR_CONTENT,
  SITE_META,
  type NavSectionKey,
} from '../data/portfolioData';
import type { ThemeMode, ThemeToggleOrigin } from '../hooks/useTheme';
import { AnimatedLogo } from './AnimatedLogo';
import { useTooltip } from './Tooltip';

interface SidebarProps {
  activeNav: NavSectionKey;
  onNavClick: (section: NavSectionKey) => void;
  theme: ThemeMode;
  onToggleTheme: (origin?: ThemeToggleOrigin) => void;
  braces: { open: string; close: string; opacity: number };
  mobileOpen?: boolean;
  onMobileOpen?: () => void;
  onMobileClose?: () => void;
  hidden?: boolean;
  onHiddenChange?: (hidden: boolean) => void;
  expandSignal?: number;
}

function ThemeSwitch({
  id,
  isDark,
  label,
  onToggle,
  className = '',
  tooltipProps,
}: {
  id: string;
  isDark: boolean;
  label: string;
  onToggle: (origin?: ThemeToggleOrigin) => void;
  className?: string;
  tooltipProps?: {
    onMouseEnter?: (e: ReactMouseEvent<HTMLElement>) => void;
    onMouseLeave?: () => void;
    onFocus?: (e: ReactFocusEvent<HTMLElement>) => void;
    onBlur?: () => void;
  };
}) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const rect = e.currentTarget.parentElement?.getBoundingClientRect();
    if (rect) {
      const thumbCenterRatio = (isDark ? 2.5 : 1) / 3.5;
      onToggle({
        x: rect.left + rect.width * thumbCenterRatio,
        y: rect.top + rect.height / 2,
      });
    } else {
      onToggle();
    }
  };

  return (
    <label
      className={`mjc-theme-switch mjc-theme-switch--compact ${className}`}
      {...tooltipProps}
    >
      <input
        id={id}
        type="checkbox"
        role="switch"
        checked={isDark}
        aria-checked={isDark}
        aria-label={label}
        onChange={handleChange}
        className="mjc-theme-switch-input"
      />
      <span className="mjc-theme-slider" aria-hidden="true" />
    </label>
  );
}

function LinkedInIcon({ className = 'w-[16px] h-[16px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon({ className = 'w-[16px] h-[16px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function SidebarToggleIcon({
  collapsed,
  className = 'w-[18px] h-[18px]',
}: {
  collapsed: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 5v14" />
      {collapsed ? (
        <>
          <path d="M9 12h11" />
          <path d="m16 8 4 4-4 4" />
        </>
      ) : (
        <>
          <path d="M20 12H9" />
          <path d="m13 8-4 4 4 4" />
        </>
      )}
    </svg>
  );
}

const TABLET_MEDIA_QUERY = '(min-width: 768px)';
const DESKTOP_MEDIA_QUERY = '(min-width: 1024px)';
const SIDEBAR_WIDTH_STORAGE_KEY = 'mjc-sidebar-width-v2';
const DEFAULT_SIDEBAR_WIDTH = 284;
const MIN_SIDEBAR_WIDTH = 256;
const MAX_SIDEBAR_WIDTH_CAP = 400;
const MIN_MAIN_CONTENT_WIDTH = 640;
const COLLAPSED_DESKTOP_WIDTH = 69;
const COLLAPSE_DRAG_THRESHOLD = 196;
const EXPAND_DRAG_THRESHOLD = 216;
const HIDE_DRAG_THRESHOLD = 32;
const SHOW_RAIL_DRAG_THRESHOLD = 24;

function computeMaxSidebarWidth(viewportWidth: number): number {
  const byRatio = Math.floor(viewportWidth * 0.34);
  const byRemaining = viewportWidth - MIN_MAIN_CONTENT_WIDTH;
  return Math.min(
    MAX_SIDEBAR_WIDTH_CAP,
    Math.max(MIN_SIDEBAR_WIDTH, Math.min(byRatio, byRemaining))
  );
}

function clampSidebarWidth(width: number, maxWidth: number): number {
  return Math.min(maxWidth, Math.max(MIN_SIDEBAR_WIDTH, Math.round(width)));
}

function readStoredSidebarWidth(): number {
  if (typeof window === 'undefined') return DEFAULT_SIDEBAR_WIDTH;
  const maxWidth = computeMaxSidebarWidth(window.innerWidth);
  try {
    const raw = window.localStorage.getItem(SIDEBAR_WIDTH_STORAGE_KEY);
    const parsed = raw ? Number(raw) : NaN;
    if (Number.isFinite(parsed)) {
      return clampSidebarWidth(parsed, maxWidth);
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }
  return clampSidebarWidth(DEFAULT_SIDEBAR_WIDTH, maxWidth);
}

/* Fixed horizontal padding locks every icon to the exact same vertical axis in all states:
   Collapsed (tablet & desktop): 14px (px-3.5) + 40px (w-10) + 14px + 1px border-r = 69px exact */
const ROW_PADDING = 'px-3.5';
const ICON_SLOT_MAIN = 'w-10 h-10 shrink-0 inline-flex items-center justify-center';
const ICON_SLOT_SUB = 'w-10 h-10 shrink-0 inline-flex items-center justify-center';
const ITEM_WIDTH_CLASS = (collapsed: boolean) => (collapsed ? 'w-10' : 'w-full');
const ITEM_HOVER_CLASS = 'hover:bg-primary/[0.06] dark:hover:bg-white/[0.07] hover:text-primary';
const EASE_CLASS = 'duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';



function revealClass(collapsed: boolean, extra = ''): string {
  return `overflow-hidden whitespace-nowrap transition-[opacity,transform] ${EASE_CLASS} ${
    collapsed
      ? 'opacity-0 -translate-x-1.5 pointer-events-none'
      : 'opacity-100 translate-x-0'
  } ${extra}`;
}

function SidebarRoleLine({ collapsed }: { collapsed: boolean }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [marquee, setMarquee] = useState<{ active: boolean; duration: number }>({
    active: false,
    duration: 11,
  });

  useEffect(() => {
    const viewport = viewportRef.current;
    const measure = measureRef.current;
    if (!viewport || !measure) return;

    const update = () => {
      const containerWidth = viewport.clientWidth;
      const contentWidth = measure.getBoundingClientRect().width;
      const active = containerWidth > 0 && contentWidth > containerWidth + 1;
      const duration = Math.max(8, Math.round(((contentWidth + 28) / 26) * 10) / 10);
      setMarquee((prev) =>
        prev.active === active && Math.abs(prev.duration - duration) < 0.2
          ? prev
          : { active, duration }
      );
    };

    update();
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(update).catch(() => {});
    }

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    observer?.observe(viewport);
    observer?.observe(measure);
    window.addEventListener('resize', update);

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [collapsed]);

  const roleMarkup = (
    <>
      <span>{SITE_META.roleTitle}</span>
      <span
        aria-hidden="true"
        className="mx-1.5 w-[3px] h-[3px] rounded-full bg-on-surface-muted/80 shrink-0"
      />
      <span>{SITE_META.workSetup}</span>
    </>
  );

  const shouldScroll = marquee.active && !collapsed;

  return (
    <div
      ref={viewportRef}
      className={`relative w-full overflow-hidden font-body text-[11.5px] leading-[1.35] tracking-normal text-on-surface-muted ${
        shouldScroll ? 'sidebar-role-marquee-viewport' : ''
      }`}
    >
      {/* Hidden intrinsic measurement probe so overflow state stays accurate while scrolling */}
      <span
        ref={measureRef}
        aria-hidden="true"
        className="pointer-events-none invisible fixed -top-[9999px] left-0 inline-flex items-center whitespace-nowrap font-body text-[11.5px] leading-[1.35] tracking-normal"
      >
        {roleMarkup}
      </span>

      {shouldScroll ? (
        <div
          style={{ '--marquee-duration': `${marquee.duration}s` } as CSSProperties}
          className="sidebar-role-marquee-track"
        >
          <span className="inline-flex items-center whitespace-nowrap">
            {roleMarkup}
            <span
              aria-hidden="true"
              className="mx-1.5 w-[3px] h-[3px] rounded-full bg-on-surface-muted/80 shrink-0"
            />
          </span>
          <span
            aria-hidden="true"
            className="sidebar-role-marquee-dup inline-flex items-center whitespace-nowrap"
          >
            {roleMarkup}
            <span
              aria-hidden="true"
              className="mx-1.5 w-[3px] h-[3px] rounded-full bg-on-surface-muted/80 shrink-0"
            />
          </span>
        </div>
      ) : (
        <span className="inline-flex items-center whitespace-nowrap">{roleMarkup}</span>
      )}
    </div>
  );
}

export function Sidebar({
  activeNav,
  onNavClick,
  theme,
  onToggleTheme,
  braces,
  mobileOpen = false,
  onMobileOpen,
  onMobileClose,
  hidden = false,
  onHiddenChange,
  expandSignal = 0,
}: SidebarProps) {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return !window.matchMedia(TABLET_MEDIA_QUERY).matches;
  });

  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
  });

  const [collapsed, setCollapsed] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return !window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
  });

  const [sidebarWidth, setSidebarWidth] = useState<number>(() => readStoredSidebarWidth());
  const [maxSidebarWidth, setMaxSidebarWidth] = useState<number>(() => {
    if (typeof window === 'undefined') return MAX_SIDEBAR_WIDTH_CAP;
    return computeMaxSidebarWidth(window.innerWidth);
  });
  const [isResizing, setIsResizing] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const dragLeftRef = useRef(0);
  const latestWidthRef = useRef(sidebarWidth);
  const collapsedRef = useRef(collapsed);
  const hiddenRef = useRef(hidden);
  const mobileOpenRef = useRef(mobileOpen);
  const onMobileOpenRef = useRef(onMobileOpen);
  const onMobileCloseRef = useRef(onMobileClose);
  const prevExpandSignalRef = useRef(expandSignal);

  const isEffectivelyHidden = isDesktop && hidden;
  const effectiveCollapsed = isMobile ? false : collapsed;
  const isDark = theme === 'dark';
  const themeLabel = isDark
    ? HEADER_CONTENT.switchToLightLabel
    : HEADER_CONTENT.switchToDarkLabel;

  const railTooltip = useTooltip({
    placement: 'right',
    offset: 12,
    disabled: isMobile || isEffectivelyHidden || !effectiveCollapsed || isResizing,
  });

  const collapseTooltip = useTooltip({
    placement: 'bottom',
    label: SIDEBAR_CONTENT.collapseLabel,
    disabled: isMobile || isEffectivelyHidden || effectiveCollapsed || isResizing,
  });

  const themeTooltip = useTooltip({
    placement: 'top',
    label: themeLabel,
    disabled: (isMobile && !mobileOpen) || isEffectivelyHidden || effectiveCollapsed || isResizing,
  });

  const resizeTooltip = useTooltip({
    placement: 'right',
    offset: 12,
    label: 'Drag to resize sidebar (double-click to reset)',
    disabled: isResizing || !isDesktop || isEffectivelyHidden,
    followCursorY: true,
  });

  const hideTooltip = railTooltip.hide;
  const getTooltipHandlers = railTooltip.getTriggerProps;

  const navScrollRef = useRef<HTMLDivElement>(null);
  const [navScrollFade, setNavScrollFade] = useState({ top: false, bottom: false });

  useEffect(() => {
    const el = navScrollRef.current;
    if (!el) return;

    const updateFade = () => {
      const hasSpace = el.clientHeight > 0;
      const top = hasSpace && el.scrollTop > 2;
      const bottom = hasSpace && el.scrollTop + el.clientHeight < el.scrollHeight - 2;
      setNavScrollFade((prev) =>
        prev.top === top && prev.bottom === bottom ? prev : { top, bottom }
      );
    };

    updateFade();
    el.addEventListener('scroll', updateFade, { passive: true });
    window.addEventListener('resize', updateFade);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateFade) : null;
    resizeObserver?.observe(el);

    return () => {
      el.removeEventListener('scroll', updateFade);
      window.removeEventListener('resize', updateFade);
      resizeObserver?.disconnect();
    };
  }, [effectiveCollapsed, mobileOpen, isEffectivelyHidden]);

  const newNavItem = NAV_ITEMS.find((item) => item.id === 'new');
  const scrollableNavItems = NAV_ITEMS.filter((item) => item.id !== 'new');

  const renderNavItem = (item: (typeof NAV_ITEMS)[number]) => {
    const isActive = activeNav === item.id;
    const isNewAction = item.id === 'new';
    const tooltipLabel = item.tooltip ?? item.label;
    return (
      <a
        key={item.id}
        href={item.href}
        aria-current={isActive ? 'true' : undefined}
        aria-label={effectiveCollapsed ? tooltipLabel : undefined}
        {...getTooltipHandlers(tooltipLabel)}
        onClick={(e) => {
          e.preventDefault();
          handleSelectNav(item.id);
        }}
        className={`group flex items-center rounded-[8px] overflow-hidden transition-[width,background-color,color] ${EASE_CLASS} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent whitespace-nowrap shrink-0 h-10 ${ITEM_WIDTH_CLASS(
          effectiveCollapsed
        )} ${
          isNewAction
            ? isActive
              ? 'bg-primary/[0.08] dark:bg-white/[0.07] text-primary font-medium'
              : `text-primary ${ITEM_HOVER_CLASS} font-medium`
            : isActive
              ? 'bg-primary/[0.08] dark:bg-white/[0.08] text-primary font-medium'
              : `text-on-surface-muted ${ITEM_HOVER_CLASS} font-medium`
        }`}
      >
        <span className={ICON_SLOT_MAIN} aria-hidden="true">
          {isNewAction ? (
            <span
              className={`w-[30px] h-[30px] rounded-[8px] inline-flex items-center justify-center transition-colors duration-state-change ease-state-change ${
                isActive
                  ? 'bg-primary/[0.11] dark:bg-white/[0.12]'
                  : 'bg-primary/[0.08] dark:bg-white/[0.09] group-hover:bg-primary/[0.12] dark:group-hover:bg-white/[0.12]'
              }`}
            >
              <span
                className={`material-symbols-outlined sidebar-icon-thin text-[19px] transition-colors ${
                  isActive ? 'text-accent-text' : 'text-primary'
                }`}
              >
                {item.icon}
              </span>
            </span>
          ) : (
            <span
              className={`material-symbols-outlined sidebar-icon-thin text-[20px] transition-colors ${
                isActive
                  ? 'text-accent-text'
                  : 'text-on-surface-muted group-hover:text-primary'
              }`}
            >
              {item.icon}
            </span>
          )}
        </span>
        <span
          className={`pl-1.5 font-body text-body-sm font-medium pr-3 ${revealClass(
            effectiveCollapsed
          )}`}
        >
          {item.label}
        </span>
      </a>
    );
  };

  useEffect(() => {
    latestWidthRef.current = sidebarWidth;
  }, [sidebarWidth]);

  useEffect(() => {
    collapsedRef.current = collapsed;
  }, [collapsed]);

  useEffect(() => {
    hiddenRef.current = hidden;
  }, [hidden]);

  useEffect(() => {
    mobileOpenRef.current = mobileOpen;
  }, [mobileOpen]);

  useEffect(() => {
    onMobileOpenRef.current = onMobileOpen;
    onMobileCloseRef.current = onMobileClose;
  }, [onMobileOpen, onMobileClose]);

  // Mobile touch swipe-to-open (swipe right) and swipe-to-close (swipe left) with real-time tracking
  useEffect(() => {
    if (!isMobile || typeof window === 'undefined') return;

    const SWIPE_LOCK_DISTANCE = 10;
    const VELOCITY_THRESHOLD = 0.35; // px/ms

    let gesture: {
      startX: number;
      startY: number;
      lastX: number;
      lastTime: number;
      prevX: number;
      prevTime: number;
      width: number;
      opening: boolean;
      locked: 'none' | 'swipe' | 'scroll';
    } | null = null;

    const clearInlineStyles = () => {
      const el = wrapperRef.current;
      if (!el) return;
      el.style.transition = '';
      el.style.visibility = '';
      el.style.transform = '';
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        gesture = null;
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target && target.closest('input, textarea, select, [role="switch"]')) {
        gesture = null;
        return;
      }
      const touch = e.touches[0];
      const now = performance.now();
      gesture = {
        startX: touch.clientX,
        startY: touch.clientY,
        lastX: touch.clientX,
        lastTime: now,
        prevX: touch.clientX,
        prevTime: now,
        width: wrapperRef.current?.offsetWidth || window.innerWidth,
        opening: !mobileOpenRef.current,
        locked: 'none',
      };
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!gesture || e.touches.length !== 1) return;
      const touch = e.touches[0];
      const dx = touch.clientX - gesture.startX;
      const dy = touch.clientY - gesture.startY;

      if (gesture.locked === 'none') {
        if (Math.abs(dx) < SWIPE_LOCK_DISTANCE && Math.abs(dy) < SWIPE_LOCK_DISTANCE) {
          return;
        }
        if (Math.abs(dy) >= Math.abs(dx) * 1.15) {
          gesture.locked = 'scroll';
          return;
        }
        if ((gesture.opening && dx > 0) || (!gesture.opening && dx < 0)) {
          gesture.locked = 'swipe';
          hideTooltip();
        } else {
          gesture.locked = 'scroll';
          return;
        }
      }

      if (gesture.locked !== 'swipe') return;

      if (e.cancelable) {
        e.preventDefault();
      }

      const now = performance.now();
      gesture.prevX = gesture.lastX;
      gesture.prevTime = gesture.lastTime;
      gesture.lastX = touch.clientX;
      gesture.lastTime = now;

      const el = wrapperRef.current;
      if (!el) return;

      const rawOffset = gesture.opening ? dx - gesture.width : dx;
      const clampedOffset = Math.max(-gesture.width, Math.min(0, rawOffset));
      el.style.transition = 'none';
      el.style.visibility = 'visible';
      el.style.transform = `translate3d(${clampedOffset}px, 0, 0)`;
    };

    const finishGesture = (cancelled: boolean) => {
      const current = gesture;
      gesture = null;
      if (!current || current.locked !== 'swipe') return;

      const dx = current.lastX - current.startX;
      const dt = Math.max(1, current.lastTime - current.prevTime);
      const vx = (current.lastX - current.prevX) / dt;
      const distanceThreshold = Math.min(80, current.width * 0.25);

      clearInlineStyles();

      if (cancelled) return;

      if (current.opening) {
        if (dx > distanceThreshold || (vx > VELOCITY_THRESHOLD && dx > 28)) {
          onMobileOpenRef.current?.();
        }
      } else {
        if (dx < -distanceThreshold || (vx < -VELOCITY_THRESHOLD && dx < -28)) {
          onMobileCloseRef.current?.();
        }
      }
    };

    const onTouchEnd = () => finishGesture(false);
    const onTouchCancel = () => finishGesture(true);

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchCancel, { passive: true });

    return () => {
      clearInlineStyles();
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchCancel);
    };
  }, [isMobile, hideTooltip]);

  useEffect(() => {
    if (expandSignal !== prevExpandSignalRef.current) {
      prevExpandSignalRef.current = expandSignal;
      if (isDesktop) {
        hiddenRef.current = false;
        collapsedRef.current = false;
        setCollapsed(false);
      }
    }
  }, [expandSignal, isDesktop]);

  const persistWidth = useCallback((width: number) => {
    try {
      window.localStorage.setItem(SIDEBAR_WIDTH_STORAGE_KEY, String(width));
    } catch {
      // Ignore storage access errors.
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mqTablet = window.matchMedia(TABLET_MEDIA_QUERY);
    const mqDesktop = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const onTabletChange = (e: MediaQueryListEvent) => {
      setIsMobile(!e.matches);
    };
    const onDesktopChange = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
      setCollapsed(!e.matches);
      if (!e.matches) {
        setIsResizing(false);
        hiddenRef.current = false;
        onHiddenChange?.(false);
      }
    };
    setIsMobile(!mqTablet.matches);
    setIsDesktop(mqDesktop.matches);
    if (mqTablet.addEventListener && mqDesktop.addEventListener) {
      mqTablet.addEventListener('change', onTabletChange);
      mqDesktop.addEventListener('change', onDesktopChange);
      return () => {
        mqTablet.removeEventListener('change', onTabletChange);
        mqDesktop.removeEventListener('change', onDesktopChange);
      };
    }
  }, [onHiddenChange]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onViewportResize = () => {
      const nextMax = computeMaxSidebarWidth(window.innerWidth);
      setMaxSidebarWidth(nextMax);
      setSidebarWidth((prev) => Math.min(prev, nextMax));
    };
    onViewportResize();
    window.addEventListener('resize', onViewportResize);
    return () => window.removeEventListener('resize', onViewportResize);
  }, []);

  useEffect(() => {
    if (!isResizing) return;

    const prevUserSelect = document.body.style.userSelect;
    document.documentElement.classList.add('mjc-resizing-sidebar');
    document.body.style.userSelect = 'none';

    const onPointerMove = (e: PointerEvent) => {
      const rawWidth = e.clientX - dragLeftRef.current;
      const currentMax = computeMaxSidebarWidth(window.innerWidth);

      if (hiddenRef.current) {
        if (rawWidth >= EXPAND_DRAG_THRESHOLD) {
          const nextWidth = clampSidebarWidth(rawWidth, currentMax);
          hiddenRef.current = false;
          collapsedRef.current = false;
          onHiddenChange?.(false);
          setCollapsed(false);
          latestWidthRef.current = nextWidth;
          setSidebarWidth(nextWidth);
        } else if (rawWidth >= SHOW_RAIL_DRAG_THRESHOLD) {
          hiddenRef.current = false;
          collapsedRef.current = true;
          onHiddenChange?.(false);
          setCollapsed(true);
        }
        return;
      }

      if (collapsedRef.current) {
        if (rawWidth < HIDE_DRAG_THRESHOLD) {
          hiddenRef.current = true;
          onHiddenChange?.(true);
          return;
        }
        if (rawWidth >= EXPAND_DRAG_THRESHOLD) {
          const nextWidth = clampSidebarWidth(rawWidth, currentMax);
          collapsedRef.current = false;
          setCollapsed(false);
          latestWidthRef.current = nextWidth;
          setSidebarWidth(nextWidth);
        }
        return;
      }

      if (rawWidth < HIDE_DRAG_THRESHOLD) {
        hiddenRef.current = true;
        collapsedRef.current = true;
        onHiddenChange?.(true);
        setCollapsed(true);
        return;
      }

      if (rawWidth < COLLAPSE_DRAG_THRESHOLD) {
        collapsedRef.current = true;
        setCollapsed(true);
        return;
      }

      const nextWidth = clampSidebarWidth(rawWidth, currentMax);
      latestWidthRef.current = nextWidth;
      setSidebarWidth(nextWidth);
    };

    const stopResizing = () => {
      setIsResizing(false);
      if (!collapsedRef.current && !hiddenRef.current) {
        persistWidth(latestWidthRef.current);
      }
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', stopResizing);
    window.addEventListener('pointercancel', stopResizing);

    return () => {
      document.documentElement.classList.remove('mjc-resizing-sidebar');
      document.body.style.userSelect = prevUserSelect;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', stopResizing);
      window.removeEventListener('pointercancel', stopResizing);
    };
  }, [isResizing, persistWidth, onHiddenChange]);

  const handleResizePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDesktop || e.button !== 0) return;
    e.preventDefault();
    resizeTooltip.hide();
    dragLeftRef.current = wrapperRef.current?.getBoundingClientRect().left ?? 0;
    setIsResizing(true);
  };

  const handleResizeDoubleClick = () => {
    if (!isDesktop) return;
    const resetWidth = clampSidebarWidth(
      DEFAULT_SIDEBAR_WIDTH,
      computeMaxSidebarWidth(window.innerWidth)
    );
    setCollapsed(false);
    setSidebarWidth(resetWidth);
    persistWidth(resetWidth);
  };

  const handleResizeKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!isDesktop) return;
    const step = e.shiftKey ? 32 : 16;
    const currentMax = computeMaxSidebarWidth(window.innerWidth);

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (hiddenRef.current) return;
      if (collapsed) {
        hiddenRef.current = true;
        onHiddenChange?.(true);
        return;
      }
      if (sidebarWidth - step < MIN_SIDEBAR_WIDTH) {
        setCollapsed(true);
      } else {
        const nextWidth = clampSidebarWidth(sidebarWidth - step, currentMax);
        setSidebarWidth(nextWidth);
        persistWidth(nextWidth);
      }
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (hiddenRef.current) {
        hiddenRef.current = false;
        onHiddenChange?.(false);
        setCollapsed(true);
      } else if (collapsed) {
        setCollapsed(false);
        const nextWidth = clampSidebarWidth(sidebarWidth, currentMax);
        setSidebarWidth(nextWidth);
        persistWidth(nextWidth);
      } else {
        const nextWidth = clampSidebarWidth(sidebarWidth + step, currentMax);
        setSidebarWidth(nextWidth);
        persistWidth(nextWidth);
      }
    } else if (e.key === 'Home') {
      e.preventDefault();
      hiddenRef.current = true;
      onHiddenChange?.(true);
      setCollapsed(true);
    } else if (e.key === 'End') {
      e.preventDefault();
      hiddenRef.current = false;
      onHiddenChange?.(false);
      setCollapsed(false);
      setSidebarWidth(currentMax);
      persistWidth(currentMax);
    }
  };

  const handleSelectNav = (section: NavSectionKey) => {
    hideTooltip();
    collapseTooltip.hide();
    if (isMobile) {
      onMobileClose?.();
    }
    onNavClick(section);
  };

  const effectiveDesktopWidth = clampSidebarWidth(sidebarWidth, maxSidebarWidth);

  return (
    <div
      ref={wrapperRef}
      aria-hidden={(isMobile && !mobileOpen) || undefined}
      inert={isMobile && !mobileOpen ? true : undefined}
      className={
        isMobile
          ? `fixed inset-0 z-50 w-full h-full transition-[transform,visibility] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              mobileOpen
                ? 'translate-x-0 visible pointer-events-auto'
                : '-translate-x-full invisible pointer-events-none'
            }`
          : 'sticky top-0 self-start h-full shrink-0 z-40'
      }
    >
      <aside
        aria-label={HEADER_CONTENT.primaryNavAriaLabel}
        aria-hidden={isEffectivelyHidden || undefined}
        inert={isEffectivelyHidden || undefined}
        style={
          isDesktop
            ? {
                width: `${
                  isEffectivelyHidden
                    ? 0
                    : effectiveCollapsed
                      ? COLLAPSED_DESKTOP_WIDTH
                      : effectiveDesktopWidth
                }px`,
              }
            : undefined
        }
        className={`h-full bg-surface-container overflow-hidden ${
          isMobile
            ? 'w-full'
            : `${isEffectivelyHidden ? 'border-r-0 pointer-events-none invisible' : 'border-r border-outline-variant'} ${
                isResizing
                  ? 'transition-none will-change-[width]'
                  : `transition-[width,visibility] ${EASE_CLASS} will-change-[width]`
              } ${effectiveCollapsed ? 'w-[69px]' : 'w-[264px] sm:w-[284px]'}`
        }`}
      >
        {/* Keep inner track at expanded width on tablet/desktop so text never wraps or reflows mid-transition */}
        <div
          style={isDesktop ? { width: `${effectiveDesktopWidth}px` } : undefined}
          className={`flex flex-col h-full min-h-0 ${isMobile ? 'w-full' : 'w-[264px] sm:w-[284px]'}`}
        >
          {/* Brand & Toggle Row — pinned at top (12px top keeps 32px centerline aligned with PageHeader; 6px bottom matches nav gap-1.5) */}
          <div className={`flex items-center pt-3 pb-1.5 shrink-0 ${ROW_PADDING}`}>
            {effectiveCollapsed ? (
              <button
                type="button"
                onClick={() => {
                  hideTooltip();
                  setCollapsed(false);
                }}
                aria-label={SIDEBAR_CONTENT.expandLabel}
                aria-expanded={false}
                {...getTooltipHandlers(SIDEBAR_CONTENT.expandLabel)}
                className={`group relative ${ICON_SLOT_MAIN} rounded-[8px] ${ITEM_HOVER_CLASS} transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent`}
              >
                {/* Glitching {M} monogram at rest — crossfades to expand icon on hover/focus */}
                <span
                  aria-hidden="true"
                  className="inline-flex items-baseline justify-center font-mono text-[14px] font-semibold leading-none tracking-tight text-primary transition-[opacity,transform] duration-150 group-hover:opacity-0 group-hover:scale-75 group-focus-visible:opacity-0 group-focus-visible:scale-75 motion-reduce:transition-none"
                >
                  <span className="text-accent-text" style={{ opacity: braces.opacity }}>
                    {braces.open}
                  </span>
                  <span>{SITE_META.brandLetters.charAt(0)}</span>
                  <span className="text-accent-text" style={{ opacity: braces.opacity }}>
                    {braces.close.slice(-1)}
                  </span>
                </span>

                {/* Thin |→ expand icon revealed on hover/focus */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center text-on-surface-muted group-hover:text-primary group-focus-visible:text-primary opacity-0 scale-75 transition-[opacity,transform,color] duration-150 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100 motion-reduce:transition-none"
                >
                  <SidebarToggleIcon collapsed={true} />
                </span>
              </button>
            ) : (
              <div className="flex items-center justify-between w-full min-w-0 gap-2">
                <div className="pl-2.5 min-w-0 flex items-center">
                  <AnimatedLogo
                    braces={braces}
                    onClick={(e) => {
                      e?.preventDefault();
                      handleSelectNav('new');
                    }}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    collapseTooltip.hide();
                    if (isMobile) {
                      onMobileClose?.();
                    } else {
                      setCollapsed(true);
                    }
                  }}
                  aria-label={SIDEBAR_CONTENT.collapseLabel}
                  aria-expanded={true}
                  {...collapseTooltip.getTriggerProps()}
                  className={`${ICON_SLOT_MAIN} rounded-[8px] text-on-surface-muted ${ITEM_HOVER_CLASS} transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent`}
                >
                  <SidebarToggleIcon collapsed={false} />
                </button>
              </div>
            )}
          </div>

          {/* Middle zone: Pinned New button, scrollable Profile–Contact menu with fades, pinned Quick Links */}
          <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
            {/* Primary Section Navigation */}
            <nav
              aria-label={HEADER_CONTENT.primaryNavAriaLabel}
              className="flex flex-col flex-1 min-h-0"
            >
              {newNavItem && (
                <div className={`shrink-0 pb-1.5 ${ROW_PADDING}`}>
                  {renderNavItem(newNavItem)}
                </div>
              )}

              <div className="relative flex-1 min-h-[98px] flex flex-col overflow-hidden">
                <div
                  ref={navScrollRef}
                  className={`flex flex-col gap-1.5 flex-1 min-h-0 overflow-y-auto overflow-x-hidden no-scrollbar py-0.5 pb-3 ${ROW_PADDING}`}
                >
                  {scrollableNavItems.map(renderNavItem)}
                </div>

                {/* Dynamic scroll fades signaling more menus above/below */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-7 max-h-[50%] bg-gradient-to-b from-surface-container via-surface-container/80 to-transparent transition-opacity duration-200 ${
                    navScrollFade.top ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-8 max-h-[50%] bg-gradient-to-t from-surface-container via-surface-container/80 to-transparent transition-opacity duration-200 ${
                    navScrollFade.bottom ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>
            </nav>

          {/* Secondary Quick Links Section — smaller utility icons anchored in the lower zone */}
          <div className={`mt-auto shrink-0 flex flex-col gap-1 py-3 ${ROW_PADDING}`}>
            <span
              aria-hidden={effectiveCollapsed}
              className={`h-5 px-2.5 mb-0.5 font-body text-[11px] font-medium uppercase tracking-[0.06em] text-on-surface-muted flex items-center ${revealClass(
                effectiveCollapsed
              )}`}
            >
              {SIDEBAR_CONTENT.quickLinksLabel}
            </span>

            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                effectiveCollapsed
                  ? `${SIDEBAR_CONTENT.linkedinLabel} (opens in a new tab)`
                  : undefined
              }
              {...getTooltipHandlers(SIDEBAR_CONTENT.linkedinLabel)}
              onClick={hideTooltip}
              className={`flex items-center rounded-[8px] text-on-surface-muted ${ITEM_HOVER_CLASS} transition-[width,background-color,color] ${EASE_CLASS} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent whitespace-nowrap h-10 ${ITEM_WIDTH_CLASS(
                effectiveCollapsed
              )}`}
            >
              <span className={ICON_SLOT_SUB} aria-hidden="true">
                <LinkedInIcon />
              </span>
              <span
                className={`flex-1 flex items-center justify-between gap-2 pl-1.5 pr-3 font-body text-body-sm font-medium ${revealClass(
                  effectiveCollapsed
                )}`}
              >
                <span className="truncate">{SIDEBAR_CONTENT.linkedinLabel}</span>
                <span
                  className="material-symbols-outlined sidebar-icon-thin text-[13px] text-on-surface-muted/70 shrink-0"
                  aria-hidden="true"
                >
                  open_in_new
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>

            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                effectiveCollapsed
                  ? `${SIDEBAR_CONTENT.githubLabel} (opens in a new tab)`
                  : undefined
              }
              {...getTooltipHandlers(SIDEBAR_CONTENT.githubLabel)}
              onClick={hideTooltip}
              className={`flex items-center rounded-[8px] text-on-surface-muted ${ITEM_HOVER_CLASS} transition-[width,background-color,color] ${EASE_CLASS} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent whitespace-nowrap h-10 ${ITEM_WIDTH_CLASS(
                effectiveCollapsed
              )}`}
            >
              <span className={ICON_SLOT_SUB} aria-hidden="true">
                <GitHubIcon />
              </span>
              <span
                className={`flex-1 flex items-center justify-between gap-2 pl-1.5 pr-3 font-body text-body-sm font-medium ${revealClass(
                  effectiveCollapsed
                )}`}
              >
                <span className="truncate">{SIDEBAR_CONTENT.githubLabel}</span>
                <span
                  className="material-symbols-outlined sidebar-icon-thin text-[13px] text-on-surface-muted/70 shrink-0"
                  aria-hidden="true"
                >
                  open_in_new
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </div>
        </div>

        {/* Pinned Bottom Profile Row — theme toggle sits beside name when expanded, badge on avatar when collapsed */}
        <div className={`shrink-0 border-t border-outline-variant/60 py-3 ${ROW_PADDING}`}>
          <div className="flex items-center min-h-10">
            <div className={ICON_SLOT_SUB}>
              <button
                type="button"
                onClick={(e) => {
                  if (!effectiveCollapsed) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  hideTooltip();
                  onToggleTheme({
                    x: rect.left + rect.width / 2,
                    y: rect.top + rect.height / 2,
                  });
                }}
                tabIndex={effectiveCollapsed ? 0 : -1}
                aria-label={
                  effectiveCollapsed
                    ? `${SITE_META.fullName} — ${isDark ? 'Dark' : 'Light'} mode. ${themeLabel}`
                    : undefined
                }
                {...getTooltipHandlers(isDark ? 'Dark mode' : 'Light mode')}
                className={`relative w-8 h-8 rounded-full bg-primary/[0.1] dark:bg-white/[0.1] text-primary font-display text-[13px] font-semibold flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-accent ${
                  effectiveCollapsed ? 'cursor-pointer hover:bg-primary/[0.16] dark:hover:bg-white/[0.16]' : 'cursor-default pointer-events-none'
                }`}
              >
                <span aria-hidden="true">{SIDEBAR_CONTENT.avatarInitial}</span>
                {/* Single minimal theme status dot/crescent at lower right of avatar when collapsed */}
                <span
                  aria-hidden="true"
                  className={`mjc-theme-orb absolute -bottom-[1px] -right-[1px] transition-[opacity,transform] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    effectiveCollapsed
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-50 pointer-events-none'
                  }`}
                />
              </button>
            </div>

            <div
              aria-hidden={effectiveCollapsed}
              className={`flex-1 min-w-0 flex items-center justify-between gap-2 pl-1.5 ${revealClass(
                effectiveCollapsed
              )}`}
            >
              <div className="flex-1 min-w-0 flex flex-col leading-tight gap-0.5">
                <span className="font-body text-body-sm font-semibold text-primary truncate">
                  {SITE_META.fullName}
                </span>
                <SidebarRoleLine collapsed={effectiveCollapsed} />
              </div>

              <div className="shrink-0 flex items-center py-1 pr-1">
                <ThemeSwitch
                  id="theme-toggle"
                  isDark={isDark}
                  label={themeLabel}
                  onToggle={onToggleTheme}
                  tooltipProps={themeTooltip.getTriggerProps()}
                />
              </div>
            </div>
          </div>
        </div>
        </div>
      </aside>

      {railTooltip.tooltipNode}
      {collapseTooltip.tooltipNode}
      {themeTooltip.tooltipNode}
      {resizeTooltip.tooltipNode}

      {/* Desktop-only draggable resize handle on the right edge */}
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize sidebar"
        aria-valuemin={0}
        aria-valuemax={maxSidebarWidth}
        aria-valuenow={
          isEffectivelyHidden ? 0 : collapsed ? COLLAPSED_DESKTOP_WIDTH : effectiveDesktopWidth
        }
        tabIndex={isEffectivelyHidden ? -1 : 0}
        onPointerDown={handleResizePointerDown}
        onDoubleClick={handleResizeDoubleClick}
        onKeyDown={handleResizeKeyDown}
        {...resizeTooltip.getTriggerProps()}
        className={`mjc-resize-handle hidden lg:flex items-center absolute select-none touch-none group z-50 focus-visible:outline-none ${
          isEffectivelyHidden
            ? isResizing
              ? 'top-0 left-0 h-full w-[8px] justify-start'
              : 'top-[58px] left-0 h-[calc(100%-58px)] w-[8px] justify-start'
            : 'top-0 -right-[5px] h-full w-[10px] justify-center'
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-full w-[2px] transition-colors duration-150 ${
            isResizing
              ? 'bg-accent'
              : 'bg-transparent group-hover:bg-accent/70 group-focus-visible:bg-accent'
          }`}
        />
      </div>
    </div>
  );
}
