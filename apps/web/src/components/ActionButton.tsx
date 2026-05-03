import type { ReactNode } from 'react'

type ActionButtonProps = {
  icon: ReactNode
  label: string
  tone?: 'default' | 'accent'
}

export function ActionButton({
  icon,
  label,
  tone = 'default',
}: ActionButtonProps) {
  const toneClass =
    tone === 'accent'
      ? 'border-indigo-200 bg-indigo-600 text-white hover:bg-indigo-500'
      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'

  return (
    <button
      className={[
        'inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors',
        toneClass,
      ].join(' ')}
      type="button"
    >
      <span className="size-4">{icon}</span>
      {label}
    </button>
  )
}
