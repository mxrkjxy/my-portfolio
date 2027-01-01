export type PromptTyperPhase = 'typing' | 'ready' | 'deleting';

export interface PromptTyperState {
  promptIndex: number;
  charIndex: number;
  phase: PromptTyperPhase;
}

export const PROMPT_TYPER_TIMINGS = {
  typeMs: 42,
  deleteMs: 20,
  readyHoldMs: 2600,
  betweenPromptsMs: 260,
} as const;

export function getDelayForPhase(state: PromptTyperState): number {
  if (state.phase === 'ready') return PROMPT_TYPER_TIMINGS.readyHoldMs;
  if (state.phase === 'deleting') {
    return state.charIndex === 0
      ? PROMPT_TYPER_TIMINGS.betweenPromptsMs
      : PROMPT_TYPER_TIMINGS.deleteMs;
  }
  return PROMPT_TYPER_TIMINGS.typeMs;
}

export function stepPromptTyper(
  state: PromptTyperState,
  promptTexts: readonly string[]
): PromptTyperState {
  if (promptTexts.length === 0) {
    return { promptIndex: 0, charIndex: 0, phase: 'typing' };
  }

  const safeIndex = state.promptIndex % promptTexts.length;
  const currentText = promptTexts[safeIndex];

  if (state.phase === 'typing') {
    const nextChar = Math.min(state.charIndex + 1, currentText.length);
    if (nextChar >= currentText.length) {
      return { promptIndex: safeIndex, charIndex: currentText.length, phase: 'ready' };
    }
    return { promptIndex: safeIndex, charIndex: nextChar, phase: 'typing' };
  }

  if (state.phase === 'ready') {
    if (promptTexts.length === 1) {
      return state;
    }
    return { promptIndex: safeIndex, charIndex: currentText.length, phase: 'deleting' };
  }

  // deleting
  if (state.charIndex > 0) {
    return { promptIndex: safeIndex, charIndex: state.charIndex - 1, phase: 'deleting' };
  }
  const nextIndex = (safeIndex + 1) % promptTexts.length;
  return { promptIndex: nextIndex, charIndex: 0, phase: 'typing' };
}

export interface KeyEventLike {
  key: string;
  defaultPrevented?: boolean;
  repeat?: boolean;
  isComposing?: boolean;
  metaKey?: boolean;
  ctrlKey?: boolean;
  altKey?: boolean;
  shiftKey?: boolean;
  targetTagName?: string | null;
  targetRole?: string | null;
  targetIsContentEditable?: boolean;
}

const INTERACTIVE_TAGS = new Set(['A', 'BUTTON', 'INPUT', 'TEXTAREA', 'SELECT', 'SUMMARY']);
const INTERACTIVE_ROLES = new Set(['button', 'link', 'tab', 'menuitem', 'switch', 'checkbox', 'radio']);

export function shouldSubmitPromptOnKeyDown(event: KeyEventLike): boolean {
  if (event.key !== 'Enter') return false;
  if (event.defaultPrevented || event.repeat || event.isComposing) return false;
  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return false;
  if (event.targetIsContentEditable) return false;

  const tag = event.targetTagName?.toUpperCase();
  if (tag && INTERACTIVE_TAGS.has(tag)) return false;

  const role = event.targetRole?.toLowerCase();
  if (role && INTERACTIVE_ROLES.has(role)) return false;

  return true;
}

export type PortfolioQuerySection =
  | 'profile'
  | 'experience'
  | 'services'
  | 'tools'
  | 'projects'
  | 'contact';

const SECTION_KEYWORDS: readonly { section: PortfolioQuerySection; patterns: RegExp[] }[] = [
  {
    section: 'projects',
    patterns: [/\bprojects?\b/, /\bshowcase\b/, /\bcase stud(y|ies)\b/, /\bapps? he built\b/],
  },
  {
    section: 'contact',
    patterns: [
      /\bcontact\b/,
      /\bemail\b/,
      /\breach\b/,
      /\bhire\b/,
      /\bconnect\b/,
      /\btouch\b/,
      /\blinkedin\b/,
      /\bgithub\b/,
      /\bresume\b/,
      /\bcv\b/,
      /\blocation\b/,
      /\bphilippines\b/,
      /\bremote\b/,
      /\bhybrid\b/,
    ],
  },
  {
    section: 'experience',
    patterns: [
      /\bexperience\b/,
      /\bcareer\b/,
      /\bjob(s)?\b/,
      /\bwork history\b/,
      /\bwhere did (he|mark) work\b/,
      /\bwork(ed|ing)?\s+(at|for)\b/,
      /\bcompan(y|ies)\b/,
      /\binfor\b/,
      /\beducation\b/,
      /\bschool\b/,
      /\bdegree\b/,
      /\bcollege\b/,
      /\buniversity\b/,
      /\bpup\b/,
      /\bscholar(ship)?\b/,
      /\baward\b/,
      /\brecognition\b/,
    ],
  },
  {
    section: 'tools',
    patterns: [
      /\btech\b/,
      /\bstack\b/,
      /\btools?\b/,
      /\btechnolog(y|ies)\b/,
      /\bskills?\b/,
      /\breact\b/,
      /\bredux\b/,
      /\btypescript\b/,
      /\bjavascript\b/,
      /\bnext(\.?js)?\b/,
      /\bnode(\.?js)?\b/,
      /\bjava\b/,
      /\bspring\b/,
      /\bcss\b/,
      /\bscss\b/,
      /\btailwind\b/,
      /\bangular\b/,
      /\bbackbone\b/,
      /\bpython\b/,
      /\bdocker\b/,
      /\bgit(lab)?\b/,
      /\bjest\b/,
      /\blearn(ing)?\b/,
      /\bkiro\b/,
      /\bcopilot\b/,
      /\bcursor\b/,
    ],
  },
  {
    section: 'services',
    patterns: [
      /\bservices?\b/,
      /\bwhat does (he|mark) do\b/,
      /\bengineering work\b/,
      /\bfront-?end\b/,
      /\bmoderniz(e|ing|ation)\b/,
      /\blegacy\b/,
      /\btest(ing)?\b/,
      /\breleases?\b/,
      /\bci\/?cd\b/,
      /\bhotfix(es)?\b/,
      /\bmentors?(hip)?\b/,
      /\baidlc\b/,
      /\bdeliver(y)?\b/,
      /\bcapabilit(y|ies)\b/,
      /\bwork\b/,
    ],
  },
  {
    section: 'profile',
    patterns: [
      /\bprofile\b/,
      /\babout\b/,
      /\bbackground\b/,
      /\bwho is\b/,
      /\bbio\b/,
      /\bvalues?\b/,
      /\bstrengths?\b/,
      /\boverview\b/,
      /\bsummary\b/,
      /\bintro(duction)?\b/,
      /\bmark\b/,
    ],
  },
];

export function matchPromptToSection(query: string): PortfolioQuerySection | null {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return null;

  for (const entry of SECTION_KEYWORDS) {
    if (entry.patterns.some((pattern) => pattern.test(normalized))) {
      return entry.section;
    }
  }
  return null;
}
