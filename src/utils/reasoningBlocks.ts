/**
 * Split a model's "reasoning" / chain-of-thought out of assistant text so the
 * UI can show it as one collapsible "think" line instead of raw tags.
 *
 * Same rules as the desktop app's chat (`_splitThink`), so a reply reads alike
 * on both:
 * - every block counts, wherever it sits — not only one at the start;
 * - an unterminated opener (still streaming) runs to the end of the text;
 * - a closer whose opener was lost (streamed or stored separately) means the
 *   message began inside reasoning;
 * - stray tags left over are removed.
 *
 * Wrappers: Qwen `think`, `thinking`, DeepSeek `redacted_reasoning` /
 * `redacted_thinking`, with or without attributes, in any case.
 */
const TAGS = ['think', 'thinking', 'redacted_' + 'reasoning', 'redacted_' + 'thinking'].join('|');
const OPEN_RE = new RegExp(`<(?:${TAGS})\\b[^>]*>`, 'i');
const OPEN_RE_G = new RegExp(`<(?:${TAGS})\\b[^>]*>`, 'gi');
const CLOSE_RE = new RegExp(`</(?:${TAGS})>`, 'i');
const CLOSE_RE_G = new RegExp(`</(?:${TAGS})>`, 'gi');
const BLOCK_RE = new RegExp(`<(?:${TAGS})\\b[^>]*>([\\s\\S]*?)(?:</(?:${TAGS})>|$)`, 'gi');

function stripTags(s: string): string {
  return s.replace(OPEN_RE_G, '').replace(CLOSE_RE_G, '').trim();
}

/** `reasoning`: every reasoning block, joined. `body`: the rest of the text. */
export function splitReasoning(full: string): { reasoning: string; body: string } {
  let norm = full;
  const firstOpen = norm.search(OPEN_RE);
  const firstClose = norm.search(CLOSE_RE);
  if (firstClose !== -1 && (firstOpen === -1 || firstClose < firstOpen)) {
    norm = `<think>${norm}`;
  }
  if (!OPEN_RE.test(norm)) return { reasoning: '', body: full.trim() };

  const thinks: string[] = [];
  const body: string[] = [];
  let cursor = 0;
  for (const m of norm.matchAll(BLOCK_RE)) {
    const start = m.index ?? 0;
    if (start > cursor) body.push(norm.slice(cursor, start));
    thinks.push(m[1] ?? '');
    cursor = start + m[0].length;
  }
  if (cursor < norm.length) body.push(norm.slice(cursor));

  return {
    reasoning: thinks.map(stripTags).filter(Boolean).join('\n\n'),
    body: body.map(stripTags).filter(Boolean).join('\n\n'),
  };
}
