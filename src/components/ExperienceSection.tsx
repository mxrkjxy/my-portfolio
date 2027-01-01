import type { RefObject } from 'react';
import {
  EXPERIENCE_CONTENT,
  type EducationItem,
  type ExperienceCompany,
  type ExperienceRole,
} from '../data/portfolioData';
import {
  AssistantSparkleMarker,
  DeferredChatTurn,
  UserPromptBubble,
} from './KiroChatPrimitives';

function formatDuration(startMonth: string, endMonth?: string): string {
  const [startYear, startM] = startMonth.split('-').map(Number);
  const now = new Date();
  const [endYear, endM] = endMonth
    ? endMonth.split('-').map(Number)
    : [now.getFullYear(), now.getMonth() + 1];

  const totalMonths = Math.max(1, (endYear - startYear) * 12 + (endM - startM) + 1);
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts: string[] = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? 'mo' : 'mos'}`);
  return parts.join(' ');
}

function RoleEntry({ role }: { role: ExperienceRole }) {
  const duration = formatDuration(role.startMonth, role.endMonth);

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-col gap-0.5">
        <h3 className="font-title text-title-md text-primary">{role.title}</h3>
        <p className="font-body text-body-sm tabular-nums text-on-surface-muted">
          {role.period} · {duration}
        </p>
        {role.recognition && (
          <p className="font-body text-body-sm font-medium text-accent-text pt-0.5">
            {EXPERIENCE_CONTENT.recognitionLabel}: {role.recognition}
          </p>
        )}
      </div>

      <ul className="flex flex-col gap-2">
        {role.highlights.map((item) => (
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

function CompanyEntry({ company }: { company: ExperienceCompany }) {
  const totalDuration = formatDuration(company.startMonth, company.endMonth);
  const arrangementLabel = company.arrangement?.replace(/\s*·\s*/g, ', ');

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-0.5">
        <h2 className="font-title text-title-lg text-primary">{company.name}</h2>
        <p className="font-body text-body-sm tabular-nums text-on-surface-muted text-pretty">
          {company.period} ({totalDuration})
          {arrangementLabel && (
            <>
              {' · '}
              <span className="whitespace-nowrap">{arrangementLabel}</span>
            </>
          )}
        </p>
        {company.location && (
          <p className="font-body text-body-sm text-on-surface-muted">{company.location}</p>
        )}
      </div>

      <div className="border-l-2 border-outline-variant/80 pl-4 sm:pl-5 flex flex-col gap-6">
        {company.roles.map((role) => (
          <RoleEntry key={role.id} role={role} />
        ))}
      </div>
    </div>
  );
}

function EducationEntry({ edu }: { edu: EducationItem }) {
  return (
    <div className="flex flex-col gap-0.5">
      <h3 className="font-title text-title-md text-primary">{edu.degree}</h3>
      <p className="font-body text-body-md text-on-surface/90 dark:text-on-surface-muted">
        {edu.institution}
      </p>
      <p className="font-body text-body-sm tabular-nums text-on-surface-muted">{edu.date}</p>
      {edu.location && (
        <p className="font-body text-body-sm text-on-surface-muted">{edu.location}</p>
      )}
      {edu.award && (
        <p className="font-body text-body-sm font-medium text-accent-text pt-1">
          {EXPERIENCE_CONTENT.awardLabel}: {edu.award}
        </p>
      )}
    </div>
  );
}

interface ExperienceSectionProps {
  scrollRootRef?: RefObject<HTMLElement | null>;
  onTurnComplete?: () => void;
}

export function ExperienceSection({ scrollRootRef, onTurnComplete }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="scroll-mt-0 pt-section-sm pb-8 lg:pt-12 lg:pb-10 bg-surface-container-low"
    >
      <div className="w-full max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col gap-6 sm:gap-8">
        {/* Turn 1: User prompt asking about Mark's work experience */}
        <UserPromptBubble text={EXPERIENCE_CONTENT.prompts.work} />

        {/* Turn 1: AI-style Markdown response walking through work experience */}
        <article className="flex items-start gap-3 sm:gap-3.5">
          <AssistantSparkleMarker />
          <div className="min-w-0 flex-1 flex flex-col gap-5 max-w-[68ch]">
            <h1 className="sr-only">Response: {EXPERIENCE_CONTENT.heading}</h1>
            <p className="font-body text-body-md leading-[1.6] text-on-surface text-pretty">
              {EXPERIENCE_CONTENT.intros.work}
            </p>

            <div className="flex flex-col gap-7">
              {EXPERIENCE_CONTENT.companies.map((company) => (
                <CompanyEntry key={company.id} company={company} />
              ))}
            </div>
          </div>
        </article>

        {/* Turn 2: Deferred follow-up prompt and education response */}
        <DeferredChatTurn
          turnKey="experience-education"
          prompt={EXPERIENCE_CONTENT.prompts.education}
          scrollRootRef={scrollRootRef}
          onComplete={onTurnComplete}
        >
          <article className="flex items-start gap-3 sm:gap-3.5">
            <AssistantSparkleMarker />
            <div className="min-w-0 flex-1 flex flex-col gap-4 max-w-[68ch]">
              <h2 className="sr-only">Response: Education</h2>
              <p className="font-body text-body-md leading-[1.6] text-on-surface text-pretty">
                {EXPERIENCE_CONTENT.intros.education}
              </p>

              <div className="flex flex-col gap-5">
                {EXPERIENCE_CONTENT.education.map((edu) => (
                  <EducationEntry key={`${edu.institution}-${edu.degree}`} edu={edu} />
                ))}
              </div>
            </div>
          </article>
        </DeferredChatTurn>
      </div>
    </section>
  );
}
