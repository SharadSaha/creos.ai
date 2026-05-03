type FilterOption<T extends string> = {
  label: string
  value: T
}

type FilterChipsProps<T extends string> = {
  activeValue: T
  options: FilterOption<T>[]
  onChange: (value: T) => void
}

export function FilterChips<T extends string>({
  activeValue,
  options,
  onChange,
}: FilterChipsProps<T>) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isActive = option.value === activeValue

        return (
          <button
            key={option.value}
            className={[
              'rounded-full border px-3 py-1.5 text-xs font-medium transition',
              isActive
                ? 'border-indigo-200 bg-indigo-600 text-white shadow-[0_8px_18px_rgba(79,70,229,0.18)]'
                : 'border-slate-200 bg-white/85 text-slate-600 hover:border-slate-300 hover:bg-white',
            ].join(' ')}
            onClick={() => onChange(option.value)}
            type="button"
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
