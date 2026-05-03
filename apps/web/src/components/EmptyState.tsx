import type { ReactNode } from 'react'

type EmptyStateProps = {
  title: string
  description: string
  accent?: ReactNode
}

export function EmptyState({ title, description, accent }: EmptyStateProps) {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center rounded-[28px] border border-dashed border-slate-200 bg-white/70 px-6 text-center">
      {accent ? <div className="mb-5">{accent}</div> : null}
      <h3 className="text-lg font-semibold tracking-[-0.03em] text-slate-900">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">{description}</p>
    </div>
  )
}
