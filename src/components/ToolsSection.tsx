import { useEffect, useState } from 'react';
import { TOOLS_CONTENT } from '../data/portfolioData';

const TOUCH_DEVICE_QUERY = '(hover: none), (pointer: coarse)';

const TAG_BASE_CLASS =
  'px-3 py-1.5 rounded font-body text-body-sm border select-none transition-[border-color,background-color,color] duration-state-change ease-state-change motion-reduce:transition-none';

const SKILL_TAG_DESKTOP = `${TAG_BASE_CLASS} bg-surface-container text-on-surface-container border-outline-variant cursor-default hover:border-accent-text hover:bg-surface-card hover:text-primary`;

const SKILL_TAG_TOUCH_DEFAULT = `${TAG_BASE_CLASS} bg-surface-container text-on-surface-container border-outline-variant cursor-pointer [-webkit-tap-highlight-color:transparent] hover:border-accent-text hover:bg-surface-card hover:text-primary active:border-accent-text active:bg-surface-card active:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-1 focus-visible:ring-offset-surface-card`;

const SKILL_TAG_TOUCH_SELECTED = `${TAG_BASE_CLASS} bg-surface-card text-primary border-accent-text cursor-pointer [-webkit-tap-highlight-color:transparent] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-1 focus-visible:ring-offset-surface-card`;

const LEARNING_HIGHLIGHT_DESKTOP = `${TAG_BASE_CLASS} bg-accent-soft text-on-accent-soft border-accent cursor-default hover:border-accent-text`;

const LEARNING_HIGHLIGHT_TOUCH_DEFAULT = `${TAG_BASE_CLASS} bg-accent-soft text-on-accent-soft border-accent cursor-pointer [-webkit-tap-highlight-color:transparent] hover:border-accent-text active:border-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-1 focus-visible:ring-offset-surface-card`;

const LEARNING_HIGHLIGHT_TOUCH_SELECTED = `${TAG_BASE_CLASS} bg-accent-soft text-on-accent-soft border-accent-text cursor-pointer [-webkit-tap-highlight-color:transparent] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-1 focus-visible:ring-offset-surface-card`;

function useIsTouchDevice(): boolean {
  const [isTouch, setIsTouch] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia(TOUCH_DEVICE_QUERY).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia(TOUCH_DEVICE_QUERY);
    const update = () => setIsTouch(mq.matches);
    update();
    if (mq.addEventListener) {
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }
  }, []);

  return isTouch;
}

interface SkillTagProps {
  label: string;
  isTouch: boolean;
  isSelected: boolean;
  highlighted?: boolean;
  onSelect: () => void;
}

function SkillTag({ label, isTouch, isSelected, highlighted = false, onSelect }: SkillTagProps) {
  if (!isTouch) {
    return (
      <span className={highlighted ? LEARNING_HIGHLIGHT_DESKTOP : SKILL_TAG_DESKTOP}>
        {label}
      </span>
    );
  }

  const className = highlighted
    ? isSelected
      ? LEARNING_HIGHLIGHT_TOUCH_SELECTED
      : LEARNING_HIGHLIGHT_TOUCH_DEFAULT
    : isSelected
      ? SKILL_TAG_TOUCH_SELECTED
      : SKILL_TAG_TOUCH_DEFAULT;

  return (
    <button type="button" aria-pressed={isSelected} onClick={onSelect} className={className}>
      {label}
    </button>
  );
}

export function ToolsSection() {
  const isTouch = useIsTouchDevice();
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  useEffect(() => {
    if (!isTouch && selectedSkill !== null) {
      setSelectedSkill(null);
    }
  }, [isTouch, selectedSkill]);

  const handleToggleSkill = (key: string) => {
    setSelectedSkill((prev) => (prev === key ? null : key));
  };

  return (
    <section
      id="tools"
      className="scroll-mt-0 pt-section-sm pb-8 lg:pt-section-lg lg:pb-10 bg-surface-container"
    >
      <div className="w-full max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm max-w-2xl pb-gutter-xs">
          <span className="font-mono text-mono-sm uppercase text-secondary">
            {TOOLS_CONTENT.kicker}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
            {TOOLS_CONTENT.heading}
          </h2>
        </div>

        {/* 1. Software Engineering Stack (Full-width, all groups visible) */}
        <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-md pb-gutter-sm border-b border-outline-variant">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-primary"
                aria-hidden="true"
              >
                terminal
              </span>
              <h3 className="font-title text-title-md text-primary">
                {TOOLS_CONTENT.stackHeading}
              </h3>
            </div>
            <span className="font-mono text-mono-sm text-secondary hidden sm:inline">
              {TOOLS_CONTENT.stackExperienceLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl gap-y-gutter-lg">
            {TOOLS_CONTENT.stackGroups.map((group, index, arr) => {
              const spanFull = arr.length % 2 === 1 && index === arr.length - 1;
              return (
                <div
                  key={group.label}
                  className={`flex flex-col gap-gutter-sm ${
                    spanFull
                      ? 'md:col-span-2 md:pt-gutter-md md:border-t md:border-outline-variant/70'
                      : ''
                  }`}
                >
                  <h4 className="font-mono text-mono-sm uppercase text-secondary">{group.label}</h4>
                  <div className="flex flex-wrap gap-gutter-sm">
                    {group.items.map((item) => {
                      const key = `stack:${group.label}:${item}`;
                      return (
                        <SkillTag
                          key={key}
                          label={item}
                          isTouch={isTouch}
                          isSelected={selectedSkill === key}
                          onSelect={() => handleToggleSkill(key)}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Currently learning (Compact full-width strip) */}
        <div className="bg-surface-card border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-outline-variant">
            <span
              className="material-symbols-outlined text-title-lg text-secondary"
              aria-hidden="true"
            >
              school
            </span>
            <h3 className="font-title text-title-md text-primary">
              {TOOLS_CONTENT.learningHeading}
            </h3>
          </div>

          <div className="flex flex-wrap gap-gutter-sm">
            {TOOLS_CONTENT.learningItems.map((item) => {
              const key = `learning:${item.label}`;
              return (
                <SkillTag
                  key={key}
                  label={item.label}
                  isTouch={isTouch}
                  isSelected={selectedSkill === key}
                  highlighted={item.highlighted}
                  onSelect={() => handleToggleSkill(key)}
                />
              );
            })}
          </div>

          <p className="font-body text-body-sm text-on-surface-muted pt-gutter-sm border-t border-outline-variant/70 max-w-3xl">
            {TOOLS_CONTENT.learningNote}
          </p>
        </div>
      </div>
    </section>
  );
}
