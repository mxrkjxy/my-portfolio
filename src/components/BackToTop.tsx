import { BACK_TO_TOP_CONTENT } from '../data/portfolioData';
import { useTooltip } from './Tooltip';

interface BackToTopProps {
  visible: boolean;
  onClick: () => void;
  raised?: boolean;
}

export function BackToTop({ visible, onClick, raised = false }: BackToTopProps) {
  const tooltip = useTooltip({
    placement: 'left',
    label: BACK_TO_TOP_CONTENT.label,
    disabled: !visible,
  });

  return (
    <>
      <div
        className={`pointer-events-none absolute inset-x-0 ${
          raised ? 'bottom-3 sm:bottom-4' : 'bottom-6'
        } z-30`}
      >
        <div className="w-full max-w-[784px] mx-auto px-5 sm:px-8 flex justify-end">
          <button
            id="back-to-top"
            type="button"
            onClick={() => {
              tooltip.hide();
              onClick();
            }}
            aria-label={BACK_TO_TOP_CONTENT.label}
            aria-hidden={!visible}
            tabIndex={visible ? 0 : -1}
            {...tooltip.getTriggerProps()}
            className={`inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-card text-primary border border-outline-variant shadow-sm transition-[opacity,transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${
              visible
                ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                : 'opacity-0 translate-y-3 scale-95 pointer-events-none'
            }`}
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_upward
            </span>
          </button>
        </div>
      </div>
      {tooltip.tooltipNode}
    </>
  );
}
