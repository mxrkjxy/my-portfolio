import type { RefObject } from 'react';
import { TOOLS_CONTENT } from '../data/portfolioData';
import {
  AssistantSparkleMarker,
  DeferredChatTurn,
  UserPromptBubble,
} from './KiroChatPrimitives';

interface ToolsSectionProps {
  scrollRootRef?: RefObject<HTMLElement | null>;
  onTurnComplete?: () => void;
}

export function ToolsSection({ scrollRootRef, onTurnComplete }: ToolsSectionProps) {
  return (
    <section
      id="tools"
      className="scroll-mt-0 pt-section-sm pb-8 lg:pt-12 lg:pb-10 bg-surface-container-low"
    >
      <div className="w-full max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col gap-6 sm:gap-8">
        {/* Turn 1: User prompt asking about technologies and tools */}
        <UserPromptBubble text={TOOLS_CONTENT.prompts.stack} />

        {/* Turn 1: AI-style Markdown response listing the tech stack */}
        <article className="flex items-start gap-3 sm:gap-3.5">
          <AssistantSparkleMarker />
          <div className="min-w-0 flex-1 flex flex-col gap-4 max-w-[68ch]">
            <h1 className="sr-only">Response: {TOOLS_CONTENT.heading}</h1>
            <p className="font-body text-body-md leading-[1.6] text-on-surface text-pretty">
              {TOOLS_CONTENT.stackIntro}
            </p>

            <ul className="flex flex-col gap-3">
              {TOOLS_CONTENT.stackGroups.map((group) => (
                <li key={group.label} className="flex items-start gap-3">
                  <span
                    className="mt-[9px] w-1.5 h-1.5 rounded-full bg-accent-text shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 font-body text-body-md leading-[1.6] text-pretty">
                    <h2 className="inline font-body text-body-md font-semibold text-primary">
                      {group.label}
                    </h2>
                    <span className="text-on-surface-muted"> — </span>
                    <span className="text-on-surface/90 dark:text-on-surface-muted">
                      {group.items.join(', ')}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* Turn 2: Deferred follow-up prompt and learning focus response */}
        <DeferredChatTurn
          turnKey="tools-learning"
          prompt={TOOLS_CONTENT.prompts.learning}
          scrollRootRef={scrollRootRef}
          onComplete={onTurnComplete}
        >
          <article className="flex items-start gap-3 sm:gap-3.5">
            <AssistantSparkleMarker />
            <div className="min-w-0 flex-1 flex flex-col gap-3.5 max-w-[68ch]">
              <h2 className="sr-only">Response: {TOOLS_CONTENT.learningHeading}</h2>
              <p className="font-body text-body-md leading-[1.6] text-on-surface text-pretty">
                {TOOLS_CONTENT.learningNote}
              </p>

              <ul className="flex flex-col gap-2">
                {TOOLS_CONTENT.learningItems.map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    <span
                      className="mt-[9px] w-1.5 h-1.5 rounded-full bg-accent-text shrink-0"
                      aria-hidden="true"
                    />
                    <span
                      className={`font-body text-body-md leading-[1.6] text-pretty ${
                        item.highlighted
                          ? 'font-semibold text-primary'
                          : 'text-on-surface/90 dark:text-on-surface-muted'
                      }`}
                    >
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </DeferredChatTurn>
      </div>
    </section>
  );
}
