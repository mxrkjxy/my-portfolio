import { useEffect } from 'react';
import {
  CONTACT_INFO,
  CORE_COMPETENCIES,
  OPS_ADMIN_SERVICES,
  PRIMARY_STACK_CATEGORIES,
  SAMPLE_PROJECTS,
  WEB_DEV_SERVICES,
  WORKSPACE_TOOL_GROUPS,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  function handlePrint() {
    document.body.classList.add('printing-resume');
    window.print();
    window.setTimeout(() => {
      document.body.classList.remove('printing-resume');
    }, 300);
  }

  function handleDownloadText() {
    const lines = [
      'MARK JAY CADA',
      'Software Engineer & General Virtual Assistant',
      `${CONTACT_INFO.location} · ${CONTACT_INFO.arrangement}`,
      `Email: ${CONTACT_INFO.email}`,
      `LinkedIn: ${CONTACT_INFO.linkedinUrl}`,
      `GitHub: ${CONTACT_INFO.githubUrl}`,
      '',
      'SUMMARY',
      'Software engineer with 5+ years of front-end development experience building and supporting e-commerce platforms. Offering reliable web interfaces, maintenance, accurate data entry, spreadsheet trackers, and administrative support.',
      '',
      'WEB DEVELOPMENT SERVICES',
      ...WEB_DEV_SERVICES.flatMap((s) => [`- ${s.title}`, ...s.points.map((p) => `  • ${p}`)]),
      '',
      'OPERATIONS & ADMIN SERVICES',
      ...OPS_ADMIN_SERVICES.flatMap((s) => [`- ${s.title}`, ...s.points.map((p) => `  • ${p}`)]),
      '',
      'CORE COMPETENCIES',
      CORE_COMPETENCIES.join(', '),
      '',
      'TOOLS & STACK',
      ...WORKSPACE_TOOL_GROUPS.map((g) => `${g.label}: ${g.items.map((i) => i.name).join(', ')}`),
      ...PRIMARY_STACK_CATEGORIES.map((c) => `${c.title}: ${c.items.join(', ')}`),
      '',
      'SAMPLE PROJECTS',
      ...SAMPLE_PROJECTS.map((p) => `- ${p.title} (${p.meta}): ${p.url}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Mark-Jay-Cada-Resume-Summary.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="resume-print-sheet w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg bg-surface-card dark:bg-dark-surface-card text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant shadow-xl"
      >
        <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 px-gutter-lg py-gutter-md bg-surface-container dark:bg-dark-surface-container border-b border-outline-variant dark:border-dark-outline-variant">
          <div className="flex items-center gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase text-secondary dark:text-dark-secondary">
              // Resume Summary
            </span>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={handlePrint}
              className="whitespace-nowrap inline-flex items-center gap-1.5 px-3 py-2 rounded bg-accent text-on-accent font-body text-label-lg hover:bg-accent-soft transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                print
              </span>
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadText}
              className="whitespace-nowrap inline-flex items-center gap-1.5 px-3 py-2 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-card dark:bg-dark-surface-card text-primary dark:text-dark-primary font-body text-label-lg hover:bg-surface-container dark:hover:bg-dark-surface-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                download
              </span>
              <span>Save .txt</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant dark:border-dark-outline-variant text-primary dark:text-dark-primary hover:bg-surface-card dark:hover:bg-dark-surface-card transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        <div className="p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="border-b border-outline-variant dark:border-dark-outline-variant pb-gutter-md flex flex-col gap-gutter-xs">
            <h2
              id="resume-modal-title"
              className="font-headline text-headline-md text-primary dark:text-dark-primary"
            >
              Mark Jay Cada
            </h2>
            <p className="font-title text-title-md text-secondary dark:text-dark-secondary">
              Software Engineer &amp; General Virtual Assistant
            </p>
            <p className="font-body text-body-sm text-on-surface-muted dark:text-dark-on-surface-muted">
              {CONTACT_INFO.location} · {CONTACT_INFO.arrangement} · {CONTACT_INFO.email} ·{' '}
              {CONTACT_INFO.linkedinLabel}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-mono text-mono-sm uppercase text-secondary dark:text-dark-secondary">
              Summary
            </h3>
            <p className="font-body text-body-md text-on-surface dark:text-dark-on-surface">
              Software engineer with 5+ years of front-end web development experience,
              focused on building and supporting e-commerce platforms. Bringing attention
              to detail, structured problem-solving, documentation, and clear
              communication to both web products and day-to-day administrative operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-mono text-mono-sm uppercase text-secondary dark:text-dark-secondary">
                Web Development
              </h3>
              {WEB_DEV_SERVICES.map((service) => (
                <div key={service.title} className="flex flex-col gap-1">
                  <h4 className="font-title text-body-md font-semibold text-primary dark:text-dark-primary">
                    {service.title}
                  </h4>
                  <ul className="list-disc list-inside text-body-sm text-on-surface-muted dark:text-dark-on-surface-muted space-y-0.5">
                    {service.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-mono text-mono-sm uppercase text-secondary dark:text-dark-secondary">
                Operations &amp; Admin
              </h3>
              {OPS_ADMIN_SERVICES.map((service) => (
                <div key={service.title} className="flex flex-col gap-1">
                  <h4 className="font-title text-body-md font-semibold text-primary dark:text-dark-primary">
                    {service.title}
                  </h4>
                  <ul className="list-disc list-inside text-body-sm text-on-surface-muted dark:text-dark-on-surface-muted space-y-0.5">
                    {service.points.slice(0, 3).map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-outline-variant dark:border-dark-outline-variant pt-gutter-md flex flex-col gap-gutter-xs">
            <h3 className="font-mono text-mono-sm uppercase text-secondary dark:text-dark-secondary">
              Core Tools &amp; Sample Work
            </h3>
            <p className="font-body text-body-sm text-on-surface dark:text-dark-on-surface">
              <strong>Competencies:</strong> {CORE_COMPETENCIES.join(', ')}
            </p>
            <p className="font-body text-body-sm text-on-surface dark:text-dark-on-surface">
              <strong>Languages &amp; Workflow:</strong>{' '}
              {PRIMARY_STACK_CATEGORIES.flatMap((c) => c.items).join(', ')}
            </p>
            <p className="font-body text-body-sm text-on-surface dark:text-dark-on-surface">
              <strong>Productivity:</strong>{' '}
              {WORKSPACE_TOOL_GROUPS.flatMap((g) => g.items.map((i) => i.name)).join(', ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
