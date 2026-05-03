import { motion } from 'framer-motion'
import type { PriorityItem } from '../lib/types'

type TodayPriorityCardProps = {
  item: PriorityItem
}

export function TodayPriorityCard({ item }: TodayPriorityCardProps) {
  return (
    <motion.article
      className="rounded-[26px] border border-slate-200/80 bg-white/90 p-5 shadow-[0_16px_38px_rgba(15,23,42,0.05)]"
      whileHover={{ y: -3 }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-indigo-600">
            {item.category}
          </span>
          <h3 className="mt-3 text-lg font-semibold tracking-[-0.03em] text-slate-900">
            {item.title}
          </h3>
        </div>
        <span className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
          {item.status}
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
      <div className="mt-5">
        <div className="flex items-center justify-between text-xs font-medium text-slate-400">
          <span>Progress</span>
          <span>{item.progress}%</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600"
            style={{ width: `${item.progress}%` }}
          />
        </div>
      </div>
    </motion.article>
  )
}
