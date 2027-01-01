import { PROJECTS_CONTENT } from '../data/portfolioData';
import { AssistantSparkleMarker, UserPromptBubble } from './KiroChatPrimitives';

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="scroll-mt-0 pt-section-sm pb-8 lg:pt-12 lg:pb-10 bg-surface-container-low"
    >
      <div className="w-full max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col gap-6 sm:gap-8">
        {/* Turn 1: User prompt asking about Mark's projects */}
        <UserPromptBubble text={PROJECTS_CONTENT.prompt} />

        {/* Turn 1: AI-style honest empty-state response */}
        <article className="flex items-start gap-3 sm:gap-3.5">
          <AssistantSparkleMarker />
          <div className="min-w-0 flex-1 flex flex-col gap-4 max-w-[68ch]">
            <h1 className="sr-only">Response: {PROJECTS_CONTENT.heading}</h1>
            <p className="font-body text-body-md leading-[1.6] text-on-surface text-pretty">
              {PROJECTS_CONTENT.description}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
