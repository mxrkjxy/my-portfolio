import { useState } from 'react';
import {
  EXPERIENCE_CONTENT,
  type EducationItem,
  type ExperienceCompany,
  type ExperienceRole,
} from '../data/portfolioData';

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

function TimelineToggleButton({
  expanded,
  controlsId,
  onClick,
}: {
  expanded: boolean;
  controlsId: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-expanded={expanded}
      aria-controls={controlsId}
      onClick={onClick}
      className="relative self-start sm:pt-1 shrink-0 inline-flex items-center gap-1 font-body text-body-sm font-medium text-on-surface-muted cursor-pointer [-webkit-tap-highlight-color:transparent] transition-[color,transform] duration-state-change ease-state-change motion-reduce:transition-none hover:text-accent-text hover:underline underline-offset-4 active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-4 focus-visible:ring-offset-surface rounded-sm before:absolute before:-inset-2.5 before:content-['']"
    >
      <span>
        {expanded ? EXPERIENCE_CONTENT.showLessLabel : EXPERIENCE_CONTENT.showMoreLabel}
      </span>
      <span
        className={`material-symbols-outlined text-[16px] leading-none text-accent-text transition-transform duration-200 motion-reduce:transition-none ${
          expanded ? 'rotate-180' : ''
        }`}
        aria-hidden="true"
      >
        expand_more
      </span>
    </button>
  );
}

function NestedRoleItem({ role, isLast }: { role: ExperienceRole; isLast: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = `experience-details-${role.id}`;
  const duration = formatDuration(role.startMonth, role.endMonth);

  return (
    <div className={`relative ${isLast ? '' : 'pb-gutter-md border-b border-outline-variant/60'}`}>
      {/* Sub-dot centered on the company timeline rail with surface gap cutting the rail cleanly */}
      <span
        aria-hidden="true"
        className={`absolute -left-[34px] top-[8px] z-10 w-2 h-2 rounded-full ring-4 ring-surface ${
          role.isCurrent
            ? 'bg-accent-text'
            : 'bg-surface border-[1.5px] border-outline'
        }`}
      />
      <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-gutter-xs sm:gap-gutter-sm">
        <div className="flex flex-col gap-0.5 min-w-0">
          <h4 className="font-body text-body-md font-medium text-primary">{role.title}</h4>
          <span className="font-body text-label-sm tracking-normal tabular-nums text-on-surface-muted">
            {role.period}
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            {duration}
          </span>
        </div>

        <TimelineToggleButton
          expanded={expanded}
          controlsId={detailsId}
          onClick={() => setExpanded((prev) => !prev)}
        />
      </header>

      {/* Smooth CSS Grid expand/collapse panel */}
      <div
        id={detailsId}
        aria-hidden={!expanded}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 invisible'
        }`}
      >
        <div className="overflow-hidden">
          <div className="pt-gutter-sm flex flex-col gap-gutter-sm">
            {role.recognition && (
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent-soft text-on-accent-soft border border-accent font-body text-body-sm font-medium">
                  <span
                    className="material-symbols-outlined text-[16px] leading-none shrink-0"
                    aria-hidden="true"
                  >
                    workspace_premium
                  </span>
                  <span>
                    {EXPERIENCE_CONTENT.recognitionLabel}: {role.recognition}
                  </span>
                </span>
              </div>
            )}

            <ul className="flex flex-col gap-1.5 font-body text-body-sm leading-[22px] text-on-surface max-w-[74ch]">
              {role.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="font-mono font-semibold text-accent-text shrink-0 leading-[22px]"
                    aria-hidden="true"
                  >
                    #
                  </span>
                  <span className="text-pretty">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelineCompanyItem({ company }: { company: ExperienceCompany }) {
  const totalDuration = formatDuration(company.startMonth, company.endMonth);

  return (
    <div className="relative pl-11 pb-gutter-lg">
      {/* Vertical timeline rail connecting down to the next milestone */}
      <span
        aria-hidden="true"
        className="absolute left-[13.5px] top-[26px] bottom-0 w-px bg-outline-variant"
      />

      {/* Work icon node aligned with the company heading */}
      <span
        aria-hidden="true"
        className={`absolute left-0 -top-0.5 w-7 h-7 rounded-full border flex items-center justify-center ${
          company.isCurrent
            ? 'bg-accent-soft text-on-accent-soft border-accent'
            : 'bg-surface-container text-secondary border-outline-variant'
        }`}
      >
        <span className="material-symbols-outlined text-[16px] leading-none">work</span>
      </span>

      <article className="pb-gutter-lg border-b border-outline-variant/70 flex flex-col gap-gutter-md">
        <header className="flex flex-col gap-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-title text-title-md text-primary">{company.name}</h3>
            {company.arrangement && (
              <span className="inline-flex items-center font-body text-label-sm tracking-normal font-medium px-2 py-0.5 rounded border border-outline-variant bg-surface-container text-on-surface-muted">
                {company.arrangement.split(' · ').map((part, idx) => (
                  <span key={part} className="inline-flex items-center">
                    {idx > 0 && (
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                    )}
                    {part}
                  </span>
                ))}
              </span>
            )}
          </div>
          {company.location && (
            <p className="font-body text-body-sm text-on-surface-muted">{company.location}</p>
          )}
          <span className="font-body text-label-sm tracking-normal tabular-nums text-on-surface-muted pt-0.5">
            {company.period}
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            {totalDuration}
          </span>
        </header>

        <div className="flex flex-col gap-gutter-md">
          {company.roles.map((role, index, arr) => (
            <NestedRoleItem key={role.id} role={role} isLast={index === arr.length - 1} />
          ))}
        </div>
      </article>
    </div>
  );
}

function TimelineEducationItem({ edu, isLast }: { edu: EducationItem; isLast: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = `education-details-${edu.degree.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  return (
    <div className={`relative pl-11 ${isLast ? '' : 'pb-gutter-lg'}`}>
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-[13.5px] top-[26px] bottom-0 w-px bg-outline-variant"
        />
      )}

      {/* Education icon node aligned with the university heading */}
      <span
        aria-hidden="true"
        className="absolute left-0 -top-0.5 w-7 h-7 rounded-full border bg-surface-container text-secondary border-outline-variant flex items-center justify-center"
      >
        <span className="material-symbols-outlined text-[16px] leading-none">school</span>
      </span>

      <article className={isLast ? '' : 'pb-gutter-lg border-b border-outline-variant/70'}>
        <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-gutter-xs sm:gap-gutter-sm">
          <div className="flex flex-col gap-0.5 min-w-0">
            <h3 className="font-title text-title-md text-primary">{edu.institution}</h3>
            {edu.location && (
              <p className="font-body text-body-sm text-on-surface-muted">{edu.location}</p>
            )}
            <p className="font-body text-body-md text-secondary pt-0.5">{edu.degree}</p>
            <span className="font-body text-label-sm tracking-normal tabular-nums text-on-surface-muted">
              {edu.date}
            </span>
          </div>

          {edu.award && (
            <TimelineToggleButton
              expanded={expanded}
              controlsId={detailsId}
              onClick={() => setExpanded((prev) => !prev)}
            />
          )}
        </header>

        {edu.award && (
          <div
            id={detailsId}
            aria-hidden={!expanded}
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 invisible'
            }`}
          >
            <div className="overflow-hidden">
              <div className="pt-gutter-sm">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent-soft text-on-accent-soft border border-accent font-body text-body-sm font-medium">
                  <span
                    className="material-symbols-outlined text-[16px] leading-none shrink-0"
                    aria-hidden="true"
                  >
                    workspace_premium
                  </span>
                  <span>
                    {EXPERIENCE_CONTENT.awardLabel}: {edu.award}
                  </span>
                </span>
              </div>
            </div>
          </div>
        )}
      </article>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-0 pt-section-sm pb-8 lg:pt-section-lg lg:pb-10 bg-surface"
    >
      <div className="w-full max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-sm uppercase text-secondary">
            {EXPERIENCE_CONTENT.kicker}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
            {EXPERIENCE_CONTENT.heading}
          </h2>
        </div>

        {/* Single continuous chronological timeline (company-grouped experience + education) */}
        <div className="flex flex-col">
          {EXPERIENCE_CONTENT.companies.map((company) => (
            <TimelineCompanyItem key={company.id} company={company} />
          ))}
          {EXPERIENCE_CONTENT.education.map((edu, index, arr) => (
            <TimelineEducationItem
              key={`${edu.institution}-${edu.degree}`}
              edu={edu}
              isLast={index === arr.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
