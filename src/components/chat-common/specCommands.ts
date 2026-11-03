import type { AgentCommandItem } from './useCommandSuggestions';

/**
 * The spec-flow chat commands (design before code) and `/loop`. The daemon handles them
 * when the message is sent; the composer only offers them in the `/` menu.
 * The English description is the i18n key, so a sentence changed here needs
 * the same edit in `vi.web.json`.
 */
const SPEC_COMMANDS: AgentCommandItem[] = [
  {
    key: 'brainstorm',
    kind: 'command',
    desc: '/brainstorm <idea> — explore the idea and write a brief in docs/designs/.',
  },
  {
    key: 'draft',
    kind: 'command',
    desc: '/draft [path] — turn the open brief into a full spec.',
  },
  {
    key: 'review',
    kind: 'command',
    desc: '/review [path] — four reviewers with no context check the spec (Cảnh, Kiểm, Hiểu, Phản biện).',
  },
  {
    key: 'approve',
    kind: 'command',
    desc: '/approve [force] — approve the reviewed spec; code changes in the folder unlock.',
  },
  {
    key: 'spec',
    kind: 'command',
    desc: '/spec <request> — write and review a spec with no questions, then you approve it; alone it shows the open spec · use <path> | done | skip.',
  },
  {
    key: 'cook',
    kind: 'command',
    desc: '/cook [idea] — write the spec, review, approve and build it with no questions; alone it takes the open spec to code.',
  },
  {
    key: 'loop',
    kind: 'command',
    desc: '/loop <request> — the agent works on it turn after turn, with no questions, until it is done.',
  },
];

/** The commands with their descriptions translated by `t`. */
export function specCommands(t: (en: string) => string): AgentCommandItem[] {
  return SPEC_COMMANDS.map((c) => ({ ...c, desc: c.desc ? t(c.desc) : c.desc }));
}
