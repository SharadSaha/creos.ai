import type { ReactNode } from 'react'

type PageHeaderProps = {
  eyebrow?: string
  title: string
  description: string
  actions?: ReactNode
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 border-b border-white/70 px-5 py-5 sm:px-7 lg:flex-row lg:items-end lg:justify-between lg:px-8">
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-indigo-600">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-[2rem]">
          {title}
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-[0.95rem]">
          {description}
        </p>
      </div>
      {actions ? <div className="flex items-center gap-3">{actions}</div> : null}
    </header>
  )
}
