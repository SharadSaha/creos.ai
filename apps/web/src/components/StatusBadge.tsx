import type { ThreadStatus } from '../lib/types'

const statusClasses: Record<ThreadStatus, string> = {
  closed: 'border-slate-200 bg-slate-100 text-slate-600',
  negotiating: 'border-amber-200 bg-amber-50 text-amber-700',
  needsReply: 'border-rose-200 bg-rose-50 text-rose-700',
  new: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  replied: 'border-indigo-200 bg-indigo-50 text-indigo-700',
}

const statusLabels: Record<ThreadStatus, string> = {
  closed: 'Closed',
  negotiating: 'Negotiating',
  needsReply: 'Needs Reply',
  new: 'New',
  replied: 'Replied',
}

type StatusBadgeProps = {
  status: ThreadStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full border px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.01em]',
        statusClasses[status],
      ].join(' ')}
    >
      {statusLabels[status]}
    </span>
  )
}
