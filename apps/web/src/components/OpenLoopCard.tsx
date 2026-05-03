import type { OpenLoopItem } from '../lib/types'

type OpenLoopCardProps = {
  item: OpenLoopItem
}

export function OpenLoopCard({ item }: OpenLoopCardProps) {
  return (
    <article className="rounded-[24px] border border-slate-200/80 bg-white/80 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
          <p className="mt-1 text-sm leading-6 text-slate-500">{item.description}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
          {item.kind}
        </span>
      </div>
      <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
        {item.meta}
      </p>
    </article>
  )
}
