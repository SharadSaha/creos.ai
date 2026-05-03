import { motion } from 'framer-motion'
import type { Idea } from '../lib/types'

type IdeaCardProps = {
  idea: Idea
  onSelect: () => void
}

export function IdeaCard({ idea, onSelect }: IdeaCardProps) {
  return (
    <motion.button
      className="h-full rounded-[28px] border border-slate-200/80 bg-white/90 p-5 text-left shadow-[0_16px_38px_rgba(15,23,42,0.04)] transition-colors hover:border-slate-300"
      onClick={onSelect}
      type="button"
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.995 }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
            {idea.source}
          </span>
          <h3 className="mt-3 text-lg font-semibold tracking-[-0.03em] text-slate-900">
            {idea.title}
          </h3>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-indigo-600">{idea.relevance}/10</p>
          <p className="text-[0.68rem] uppercase tracking-[0.16em] text-slate-400">Fit</p>
        </div>
      </div>
      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{idea.excerpt}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {idea.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-600"
          >
            {tag}
          </span>
        ))}
      </div>
      <p className="mt-5 text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
        {idea.timestamp}
      </p>
    </motion.button>
  )
}
