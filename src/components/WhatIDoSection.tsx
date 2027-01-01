import type { RefObject } from 'react';
import { WHAT_I_DO_CONTENT, type ServiceCard } from '../data/portfolioData';
import {
  AssistantSparkleMarker,
  DeferredChatTurn,
  UserPromptBubble,
} from './KiroChatPrimitives';

function CapabilityGroup({ service }: { service: ServiceCard }) {
  return (
    <div className="flex flex-col gap-2.5">
      <h2 className="font-title text-title-md text-primary">{service.title}</h2>
      <ul className="flex flex-col gap-2">
        {service.items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span
              className="mt-[9px] w-1.5 h-1.5 rounded-full bg-accent-text shrink-0"
              aria-hidden="true"
            />
            <span className="font-body text-body-md leading-[1.6] text-on-surface/90 dark:text-on-surface-muted text-pretty">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface WhatIDoSectionProps {
  scrollRootRef?: RefObject<HTMLElement | null>;
  onTurnComplete?: () => void;
}

export function WhatIDoSection({ scrollRootRef, onTurnComplete }: WhatIDoSectionProps) {
  const [frontendTrack, deliveryTrack] = WHAT_I_DO_CONTENT.tracks;

  return (
    <section
      id="services"
      className="scroll-mt-0 pt-section-sm pb-8 lg:pt-12 lg:pb-10 bg-surface-container-low"
    >
      <div className="w-full max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col gap-6 sm:gap-8">
        {/* Turn 1: User prompt asking about Mark's engineering work */}
        <div id={frontendTrack.id} className="scroll-mt-20">
          <UserPromptBubble text={WHAT_I_DO_CONTENT.prompts.overview} />
        </div>

        {/* Turn 1: AI-style Markdown response for front-end & modernization */}
        <article className="flex items-start gap-3 sm:gap-3.5">
          <AssistantSparkleMarker />
          <div className="min-w-0 flex-1 flex flex-col gap-4 max-w-[68ch]">
            <h1 className="sr-only">Response: {WHAT_I_DO_CONTENT.heading}</h1>
            <p className="font-body text-body-md leading-[1.6] text-on-surface text-pretty">
              {WHAT_I_DO_CONTENT.intros.frontend}
            </p>

            <div className="flex flex-col gap-5">
              {frontendTrack.services.map((service) => (
                <CapabilityGroup key={service.title} service={service} />
              ))}
            </div>
          </div>
        </article>

        {/* Turn 2: Deferred follow-up prompt and delivery response */}
        <DeferredChatTurn
          turnKey="services-delivery"
          id={deliveryTrack.id}
          prompt={WHAT_I_DO_CONTENT.prompts.delivery}
          scrollRootRef={scrollRootRef}
          onComplete={onTurnComplete}
        >
          <article className="flex items-start gap-3 sm:gap-3.5">
            <AssistantSparkleMarker />
            <div className="min-w-0 flex-1 flex flex-col gap-4 max-w-[68ch]">
              <p className="font-body text-body-md leading-[1.6] text-on-surface text-pretty">
                <span className="sr-only">Response: </span>
                {WHAT_I_DO_CONTENT.intros.delivery}
              </p>

              <div className="flex flex-col gap-5">
                {deliveryTrack.services.map((service) => (
                  <CapabilityGroup key={service.title} service={service} />
                ))}
              </div>
            </div>
          </article>
        </DeferredChatTurn>
      </div>
    </section>
  );
}
