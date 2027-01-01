import type { RefObject } from 'react';
import { PROFILE_CONTENT } from '../data/portfolioData';
import {
  AssistantSparkleMarker,
  DeferredChatTurn,
  UserPromptBubble,
} from './KiroChatPrimitives';

interface ProfileSectionProps {
  scrollRootRef?: RefObject<HTMLElement | null>;
  onTurnComplete?: () => void;
}

export function ProfileSection({ scrollRootRef, onTurnComplete }: ProfileSectionProps) {
  return (
    <section
      id="profile"
      className="scroll-mt-0 pt-section-sm pb-8 lg:pt-12 lg:pb-10 bg-surface-container-low"
    >
      <div className="w-full max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col gap-6 sm:gap-8">
        {/* Turn 1: User prompt asking about Mark's background */}
        <UserPromptBubble text={PROFILE_CONTENT.prompts.background} />

        {/* Turn 1: AI-style Markdown profile response */}
        <article className="flex items-start gap-3 sm:gap-3.5">
          <AssistantSparkleMarker />
          <div className="min-w-0 flex-1 flex flex-col gap-4 max-w-[68ch]">
            <h1 className="sr-only">Response: {PROFILE_CONTENT.heading}</h1>

            <div className="flex flex-col gap-3.5">
              {PROFILE_CONTENT.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="font-body text-body-md leading-[1.6] text-on-surface text-pretty"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <blockquote className="border-l-2 border-accent/65 pl-4 py-0.5 font-body text-body-md text-primary text-pretty">
              {PROFILE_CONTENT.closingNote}
            </blockquote>
          </div>
        </article>

        {/* Turn 2: Deferred follow-up prompt and AI response */}
        <DeferredChatTurn
          turnKey="profile-values"
          prompt={PROFILE_CONTENT.prompts.values}
          scrollRootRef={scrollRootRef}
          onComplete={onTurnComplete}
        >
          <article className="flex items-start gap-3 sm:gap-3.5">
            <AssistantSparkleMarker />
            <div className="min-w-0 flex-1 flex flex-col gap-3.5 max-w-[68ch]">
              <h2 className="sr-only">Response: {PROFILE_CONTENT.valuesHeading}</h2>
              <p className="font-body text-body-md leading-[1.6] text-on-surface text-pretty">
                {PROFILE_CONTENT.valuesIntro}
              </p>

              <ul className="flex flex-col gap-3">
                {PROFILE_CONTENT.values.map((value) => (
                  <li key={value.title} className="flex items-start gap-3">
                    <span
                      className="mt-[9px] w-1.5 h-1.5 rounded-full bg-accent-text shrink-0"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 font-body text-body-md leading-[1.6] text-pretty">
                      <h3 className="inline font-body text-body-md font-semibold text-primary">
                        {value.title}
                      </h3>
                      <span className="text-on-surface-muted"> — </span>
                      <span className="text-on-surface/90 dark:text-on-surface-muted">
                        {value.description}
                      </span>
                    </div>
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
