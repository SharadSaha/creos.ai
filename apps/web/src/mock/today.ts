import type { OpenLoopItem, PriorityItem, SignalItem } from '../lib/types'

export const priorityItems: PriorityItem[] = [
  {
    category: 'Inbox',
    description: 'Package the most likely close with a concise recommendation and usage framing.',
    id: 'priority-1',
    progress: 68,
    status: 'In motion',
    title: 'Reply to Nike Running',
  },
  {
    category: 'Ideas',
    description: 'Review the two strongest angles from last week and mark one for production readiness.',
    id: 'priority-2',
    progress: 36,
    status: 'Queued',
    title: 'Review 2 idea candidates',
  },
  {
    category: 'Create',
    description: 'Draft a founder-style post with a clear hook, a short narrative spine, and one CTA.',
    id: 'priority-3',
    progress: 54,
    status: 'Drafting',
    title: 'Draft a post for Monday',
  },
  {
    category: 'Pipeline',
    description: 'Prepare a clean two-option proposal for the current negotiation thread with Notion.',
    id: 'priority-4',
    progress: 22,
    status: 'Waiting',
    title: 'Send proposal revision',
  },
]

export const openLoopItems: OpenLoopItem[] = [
  {
    description: 'A draft exists, but it needs explicit usage pricing before it should go out.',
    id: 'loop-1',
    kind: 'Draft',
    meta: 'Adobe Express • usage options missing',
    title: 'Finalize paid usage reply',
  },
  {
    description: 'Three captured notes have not been promoted, merged, or archived yet.',
    id: 'loop-2',
    kind: 'Ideas',
    meta: 'Vault hygiene • 3 uncategorized',
    title: 'Process raw idea fragments',
  },
  {
    description: 'A pilot ask came through on Instagram and still needs qualification.',
    id: 'loop-3',
    kind: 'Reply',
    meta: 'Rhode • inbound from Apr 29',
    title: 'Qualify small skincare pilot',
  },
]

export const signalItems: SignalItem[] = [
  {
    description: 'Three recent inbound threads mention “lightweight” or “pilot” language. A compact starter offer may improve close speed.',
    id: 'signal-1',
    title: 'Starter package opportunity',
    type: 'Offer',
  },
  {
    description: 'Productivity and systems-led brands continue to respond well to founder perspective mixed with precise edits.',
    id: 'signal-2',
    title: 'Recurring positioning fit',
    type: 'Pattern',
  },
  {
    description: 'The Nike and Linear threads can both reuse the same concise package structure with only minor wording changes.',
    id: 'signal-3',
    title: 'Reply reuse available',
    type: 'Efficiency',
  },
]
