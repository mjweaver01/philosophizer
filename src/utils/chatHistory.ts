import type { UIMessage } from 'ai';

type MessagePart = UIMessage['parts'][number];

/** Rough average for English text. Greek or Hebrew text uses more tokens. */
const CHARS_PER_TOKEN = 4;

const FINISHED_TOOL_STATES = new Set([
  'output-available',
  'output-error',
  'output-denied',
]);

function isToolPart(part: MessagePart): boolean {
  return part.type.startsWith('tool-') || part.type === 'dynamic-tool';
}

function isFinishedPart(part: MessagePart): boolean {
  if (!isToolPart(part)) return true;
  return (
    'state' in part &&
    typeof part.state === 'string' &&
    FINISHED_TOOL_STATES.has(part.state)
  );
}

function hasContent(part: MessagePart): boolean {
  if (part.type === 'text') {
    return 'text' in part && String(part.text).trim().length > 0;
  }
  return (
    isToolPart(part) || part.type === 'file' || part.type.startsWith('data-')
  );
}

/**
 * Split a reply into its steps. The AI SDK marks the start of each model call
 * with a 'step-start' part.
 */
function splitIntoSteps(parts: MessagePart[]): MessagePart[][] {
  const steps: MessagePart[][] = [];
  for (const part of parts) {
    const current = steps.at(-1);
    if (!current || part.type === 'step-start') {
      steps.push([part]);
    } else {
      current.push(part);
    }
  }
  return steps;
}

/**
 * Remove what an interrupted reply left unfinished.
 *
 * Pressing Stop during a tool call leaves the call in the chat without a
 * result. The AI SDK rejects every later request that contains one, and chats
 * are saved with their parts, so the chat would stay broken after a reload.
 * A step with nothing but reasoning left is dropped too, since providers can
 * reject an assistant message that has no text or tool call.
 */
export function removeUnfinishedParts(messages: UIMessage[]): UIMessage[] {
  const result: UIMessage[] = [];

  for (const message of messages) {
    if (message.role !== 'assistant' || !Array.isArray(message.parts)) {
      result.push(message);
      continue;
    }

    const parts = splitIntoSteps(message.parts)
      .map(step => step.filter(isFinishedPart))
      .filter(step => step.some(hasContent))
      .flat();

    if (parts.length > 0) {
      result.push({ ...message, parts });
    }
  }

  return result;
}

function estimateTokens(message: UIMessage): number {
  return Math.ceil(JSON.stringify(message.parts).length / CHARS_PER_TOKEN);
}

/**
 * Drop the oldest turns until the history fits in roughly `maxTokens`.
 *
 * A turn is a user message plus the replies to it, so a question is never
 * separated from its answer. The latest turn is always kept, even when it is
 * over the limit on its own.
 */
export function trimHistory(
  messages: UIMessage[],
  maxTokens: number
): UIMessage[] {
  const turns: UIMessage[][] = [];
  for (const message of messages) {
    const current = turns.at(-1);
    if (!current || message.role === 'user') {
      turns.push([message]);
    } else {
      current.push(message);
    }
  }

  const kept: UIMessage[][] = [];
  let total = 0;
  for (const turn of turns.reverse()) {
    total += turn.reduce((sum, message) => sum + estimateTokens(message), 0);
    if (kept.length > 0 && total > maxTokens) break;
    kept.unshift(turn);
  }

  return kept.flat();
}

/**
 * Get a chat's history ready to send to the model. Without `maxTokens` the
 * whole history is sent.
 */
export function prepareChatHistory(
  messages: UIMessage[],
  maxTokens?: number
): UIMessage[] {
  const finished = removeUnfinishedParts(messages);
  return maxTokens ? trimHistory(finished, maxTokens) : finished;
}
