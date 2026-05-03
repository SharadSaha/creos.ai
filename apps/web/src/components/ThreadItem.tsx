import { motion } from 'framer-motion'
import type { Thread } from '../lib/types'
import { StatusBadge } from './StatusBadge'

type ThreadItemProps = {
  isSelected: boolean
  onSelect: () => void
  thread: Thread
}

export function ThreadItem({ isSelected, onSelect, thread }: ThreadItemProps) {
  return (
    <motion.button
      className={[
        'relative w-full rounded-[22px] border p-4 text-left transition-colors',
        isSelected
          ? 'border-indigo-100 bg-white shadow-[0_16px_30px_rgba(15,23,42,0.08)]'
          : 'border-transparent bg-transparent hover:border-slate-200 hover:bg-white/75',
      ].join(' ')}
      layout
      onClick={onSelect}
      type="button"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.995 }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-900">{thread.sender}</p>
          <p className="mt-1 truncate text-sm text-slate-700">{thread.subject}</p>
        </div>
        <p className="shrink-0 text-xs font-medium text-slate-400">{thread.dateLabel}</p>
      </div>
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">{thread.preview}</p>
      <div className="mt-3 flex items-center justify-between gap-2">
        <StatusBadge status={thread.status} />
        <span className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
          {thread.source}
        </span>
      </div>
    </motion.button>
  )
}
