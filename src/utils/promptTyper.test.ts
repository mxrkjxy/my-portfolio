import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getDelayForPhase,
  matchPromptToSection,
  shouldSubmitPromptOnKeyDown,
  stepPromptTyper,
  PROMPT_TYPER_TIMINGS,
  type PromptTyperState,
} from './promptTyper';

test('types forward character by character and enters ready phase at end', () => {
  const prompts = ['Hi', 'Yo'];
  let state: PromptTyperState = { promptIndex: 0, charIndex: 0, phase: 'typing' };

  state = stepPromptTyper(state, prompts);
  assert.deepEqual(state, { promptIndex: 0, charIndex: 1, phase: 'typing' });

  state = stepPromptTyper(state, prompts);
  assert.deepEqual(state, { promptIndex: 0, charIndex: 2, phase: 'ready' });
  assert.equal(getDelayForPhase(state), PROMPT_TYPER_TIMINGS.readyHoldMs);
});

test('transitions from ready to deleting, then wraps to next prompt', () => {
  const prompts = ['Hi', 'Yo'];
  let state: PromptTyperState = { promptIndex: 0, charIndex: 2, phase: 'ready' };

  state = stepPromptTyper(state, prompts);
  assert.deepEqual(state, { promptIndex: 0, charIndex: 2, phase: 'deleting' });

  state = stepPromptTyper(state, prompts);
  assert.deepEqual(state, { promptIndex: 0, charIndex: 1, phase: 'deleting' });

  state = stepPromptTyper(state, prompts);
  assert.deepEqual(state, { promptIndex: 0, charIndex: 0, phase: 'deleting' });
  assert.equal(getDelayForPhase(state), PROMPT_TYPER_TIMINGS.betweenPromptsMs);

  state = stepPromptTyper(state, prompts);
  assert.deepEqual(state, { promptIndex: 1, charIndex: 0, phase: 'typing' });
});

test('wraps back to index 0 after the final prompt finishes deleting', () => {
  const prompts = ['A', 'B'];
  const state = stepPromptTyper(
    { promptIndex: 1, charIndex: 0, phase: 'deleting' },
    prompts
  );
  assert.deepEqual(state, { promptIndex: 0, charIndex: 0, phase: 'typing' });
});

test('stays ready when there is only one prompt', () => {
  const prompts = ['Only one'];
  const state = stepPromptTyper(
    { promptIndex: 0, charIndex: prompts[0].length, phase: 'ready' },
    prompts
  );
  assert.deepEqual(state, { promptIndex: 0, charIndex: prompts[0].length, phase: 'ready' });
});

test('allows plain Enter on non-interactive targets and blocks interactive or modified presses', () => {
  assert.equal(shouldSubmitPromptOnKeyDown({ key: 'Enter', targetTagName: 'BODY' }), true);
  assert.equal(shouldSubmitPromptOnKeyDown({ key: 'Enter', targetTagName: 'MAIN' }), true);
  assert.equal(shouldSubmitPromptOnKeyDown({ key: ' ' }), false);
  assert.equal(shouldSubmitPromptOnKeyDown({ key: 'Enter', repeat: true }), false);
  assert.equal(shouldSubmitPromptOnKeyDown({ key: 'Enter', ctrlKey: true }), false);
  assert.equal(shouldSubmitPromptOnKeyDown({ key: 'Enter', shiftKey: true }), false);
  assert.equal(shouldSubmitPromptOnKeyDown({ key: 'Enter', targetTagName: 'BUTTON' }), false);
  assert.equal(shouldSubmitPromptOnKeyDown({ key: 'Enter', targetTagName: 'A' }), false);
  assert.equal(shouldSubmitPromptOnKeyDown({ key: 'Enter', targetTagName: 'INPUT' }), false);
  assert.equal(shouldSubmitPromptOnKeyDown({ key: 'Enter', targetRole: 'tab' }), false);
  assert.equal(
    shouldSubmitPromptOnKeyDown({ key: 'Enter', targetIsContentEditable: true }),
    false
  );
});

test('matches typed queries to the corresponding portfolio section', () => {
  assert.equal(matchPromptToSection('Tell me about your background'), 'profile');
  assert.equal(matchPromptToSection('Where did he work?'), 'experience');
  assert.equal(matchPromptToSection('What services does he offer?'), 'services');
  assert.equal(matchPromptToSection('Does he know React and Spring Boot?'), 'tools');
  assert.equal(matchPromptToSection('Show me projects'), 'projects');
  assert.equal(matchPromptToSection('Can I get his email or resume?'), 'contact');
  assert.equal(matchPromptToSection('Give me a quick overview'), 'profile');
  assert.equal(matchPromptToSection('   '), null);
  assert.equal(matchPromptToSection('what is the weather today'), null);
});
