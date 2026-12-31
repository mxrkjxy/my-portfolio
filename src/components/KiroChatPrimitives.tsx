import { KiroSparkleIcon } from './KiroSparkleIcon';

export function UserPromptBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[88%] sm:max-w-[75%] rounded-2xl rounded-tr-sm bg-surface-container border border-outline-variant px-4 py-3 sm:px-5 sm:py-3.5">
        <p className="font-body text-body-md font-medium text-primary text-pretty">
          <span className="sr-only">Prompt: </span>
          {text}
        </p>
      </div>
    </div>
  );
}

export function AssistantSparkleMarker() {
  return (
    <div
      className="mt-0.5 sm:mt-1 w-6 h-6 rounded-md bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0"
      aria-hidden="true"
    >
      <KiroSparkleIcon className="w-3.5 h-3.5" />
    </div>
  );
}
