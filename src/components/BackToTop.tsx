import { BACK_TO_TOP_CONTENT } from '../data/portfolioData';

interface BackToTopProps {
  visible: boolean;
  onClick: () => void;
}

export function BackToTop({ visible, onClick }: BackToTopProps) {
  if (!visible) return null;

  return (
    <button
      id="back-to-top"
      type="button"
      onClick={onClick}
      aria-label={BACK_TO_TOP_CONTENT.label}
      title={BACK_TO_TOP_CONTENT.label}
      className="fixed bottom-6 right-6 z-40 inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-card text-primary border border-outline-variant shadow-sm transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
    >
      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
        arrow_upward
      </span>
    </button>
  );
}
