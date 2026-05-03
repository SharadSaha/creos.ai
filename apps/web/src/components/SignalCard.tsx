import { motion } from 'framer-motion'
import type { SignalItem } from '../lib/types'

type SignalCardProps = {
  item: SignalItem
}

export function SignalCard({ item }: SignalCardProps) {
  return (
    <motion.article
      className="rounded-[26px] border border-slate-200/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(244,245,248,0.96))] p-5"
      whileHover={{ y: -3 }}
    >
      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-indigo-500">
        {item.type}
      </p>
      <h3 className="mt-3 text-base font-semibold tracking-[-0.03em] text-slate-900">
        {item.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
    </motion.article>
  )
}
