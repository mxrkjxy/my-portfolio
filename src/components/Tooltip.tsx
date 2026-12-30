import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent as ReactFocusEvent,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import { createPortal } from 'react-dom';

export type TooltipPlacement = 'right' | 'left' | 'top' | 'bottom';

export interface TooltipOptions {
  placement?: TooltipPlacement;
  offset?: number;
  label?: string;
  disabled?: boolean;
  followCursorY?: boolean;
}

interface ActiveTooltip {
  fallbackLabel: string;
  el: HTMLElement;
  anchorX: number;
  anchorY: number;
  rect: DOMRect;
}

interface PositionedStyle {
  top: number;
  left: number;
  arrowOffset: number;
  ready: boolean;
}

const VIEWPORT_PADDING = 8;
const DEFAULT_OFFSET = 10;
const ARROW_SIZE = 8;
const ARROW_EDGE_PADDING = 10;

function matchesFocusVisible(target: EventTarget | null, fallback: HTMLElement): boolean {
  const el = target instanceof Element ? target : fallback;
  try {
    return el.matches(':focus-visible');
  } catch {
    return true;
  }
}

export function useTooltip({
  placement = 'right',
  offset = DEFAULT_OFFSET,
  label: liveLabel,
  disabled = false,
  followCursorY = false,
}: TooltipOptions = {}) {
  const [active, setActive] = useState<ActiveTooltip | null>(null);
  const [position, setPosition] = useState<PositionedStyle>({
    top: 0,
    left: 0,
    arrowOffset: 0,
    ready: false,
  });
  const tipRef = useRef<HTMLDivElement>(null);

  const hide = useCallback(() => {
    setActive(null);
    setPosition((prev) => (prev.ready ? { ...prev, ready: false } : prev));
  }, []);

  const show = useCallback(
    (fallbackLabel: string, el: HTMLElement | null, pointerY?: number) => {
      if (disabled || !el) return;
      const rect = el.getBoundingClientRect();
      const anchorX = rect.left + rect.width / 2;
      const anchorY =
        followCursorY && typeof pointerY === 'number'
          ? Math.min(Math.max(pointerY, rect.top + 16), rect.bottom - 16)
          : rect.top + rect.height / 2;
      setActive({ fallbackLabel, el, anchorX, anchorY, rect });
    },
    [disabled, followCursorY]
  );

  const getTriggerProps = useCallback(
    (triggerLabel?: string) => ({
      onMouseEnter: (e: ReactMouseEvent<HTMLElement>) =>
        show(triggerLabel ?? liveLabel ?? '', e.currentTarget, e.clientY),
      onMouseMove: followCursorY
        ? (e: ReactMouseEvent<HTMLElement>) => {
            if (disabled) return;
            const el = e.currentTarget;
            const rect = el.getBoundingClientRect();
            const anchorY = Math.min(Math.max(e.clientY, rect.top + 16), rect.bottom - 16);
            setActive((prev) =>
              prev && prev.el === el
                ? { ...prev, anchorY, rect }
                : prev
            );
          }
        : undefined,
      onMouseLeave: hide,
      onFocus: (e: ReactFocusEvent<HTMLElement>) => {
        if (!matchesFocusVisible(e.target, e.currentTarget)) return;
        show(triggerLabel ?? liveLabel ?? '', e.currentTarget);
      },
      onBlur: hide,
    }),
    [disabled, followCursorY, hide, liveLabel, show]
  );

  useEffect(() => {
    if (disabled && active) {
      hide();
    }
  }, [disabled, active, hide]);

  useEffect(() => {
    if (!active) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        hide();
      }
    };

    window.addEventListener('scroll', hide, { passive: true, capture: true });
    window.addEventListener('resize', hide, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', hide, { capture: true });
      window.removeEventListener('resize', hide);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [active, hide]);

  const resolvedLabel = liveLabel ?? active?.fallbackLabel ?? '';

  useLayoutEffect(() => {
    if (!active || !tipRef.current) return;

    const tipRect = tipRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const { rect, anchorX, anchorY } = active;

    let top = 0;
    let left = 0;
    let arrowOffset = 0;

    if (placement === 'right') {
      left = rect.right + offset;
      top = anchorY - tipRect.height / 2;
      if (left + tipRect.width > vw - VIEWPORT_PADDING) {
        left = Math.max(VIEWPORT_PADDING, rect.left - tipRect.width - offset);
      }
      top = Math.min(Math.max(top, VIEWPORT_PADDING), vh - tipRect.height - VIEWPORT_PADDING);
      arrowOffset = Math.min(
        Math.max(anchorY - top, ARROW_EDGE_PADDING),
        tipRect.height - ARROW_EDGE_PADDING
      );
    } else if (placement === 'left') {
      left = rect.left - tipRect.width - offset;
      top = anchorY - tipRect.height / 2;
      if (left < VIEWPORT_PADDING) {
        left = Math.min(vw - tipRect.width - VIEWPORT_PADDING, rect.right + offset);
      }
      top = Math.min(Math.max(top, VIEWPORT_PADDING), vh - tipRect.height - VIEWPORT_PADDING);
      arrowOffset = Math.min(
        Math.max(anchorY - top, ARROW_EDGE_PADDING),
        tipRect.height - ARROW_EDGE_PADDING
      );
    } else if (placement === 'top') {
      top = rect.top - tipRect.height - offset;
      left = anchorX - tipRect.width / 2;
      if (top < VIEWPORT_PADDING) {
        top = Math.min(vh - tipRect.height - VIEWPORT_PADDING, rect.bottom + offset);
      }
      left = Math.min(Math.max(left, VIEWPORT_PADDING), vw - tipRect.width - VIEWPORT_PADDING);
      arrowOffset = Math.min(
        Math.max(anchorX - left, ARROW_EDGE_PADDING + ARROW_SIZE / 2),
        tipRect.width - (ARROW_EDGE_PADDING + ARROW_SIZE / 2)
      );
    } else {
      top = rect.bottom + offset;
      left = anchorX - tipRect.width / 2;
      if (top + tipRect.height > vh - VIEWPORT_PADDING) {
        top = Math.max(VIEWPORT_PADDING, rect.top - tipRect.height - offset);
      }
      left = Math.min(Math.max(left, VIEWPORT_PADDING), vw - tipRect.width - VIEWPORT_PADDING);
      arrowOffset = Math.min(
        Math.max(anchorX - left, ARROW_EDGE_PADDING + ARROW_SIZE / 2),
        tipRect.width - (ARROW_EDGE_PADDING + ARROW_SIZE / 2)
      );
    }

    setPosition({
      top: Math.round(top),
      left: Math.round(left),
      arrowOffset: Math.round(arrowOffset),
      ready: true,
    });
  }, [active, offset, placement, resolvedLabel]);

  const arrowClasses: Record<TooltipPlacement, string> = {
    right: '-left-[5px] -translate-y-1/2 border-l border-b',
    left: '-right-[5px] -translate-y-1/2 border-r border-t',
    top: '-bottom-[5px] -translate-x-1/2 border-r border-b',
    bottom: '-top-[5px] -translate-x-1/2 border-l border-t',
  };

  const arrowStyle =
    placement === 'left' || placement === 'right'
      ? { top: `${position.arrowOffset}px` }
      : { left: `${position.arrowOffset}px` };

  const tooltipNode =
    active && resolvedLabel && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={tipRef}
            role="tooltip"
            data-placement={placement}
            style={{
              top: `${position.top}px`,
              left: `${position.left}px`,
              visibility: position.ready ? 'visible' : 'hidden',
            }}
            className="app-tooltip fixed z-[70] pointer-events-none px-3 py-1.5 rounded-[8px] bg-[#1c1723] dark:bg-[#110f14] text-white dark:text-[#f3f0f8] border border-white/[0.1] dark:border-white/[0.14] shadow-[0_8px_24px_rgba(0,0,0,0.32)] font-body text-[13px] font-medium leading-tight whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              style={arrowStyle}
              className={`absolute w-2 h-2 rotate-45 bg-[#1c1723] dark:bg-[#110f14] border-white/[0.1] dark:border-white/[0.14] ${arrowClasses[placement]}`}
            />
            {resolvedLabel}
          </div>,
          document.body
        )
      : null;

  return { getTriggerProps, hide, tooltipNode };
}
