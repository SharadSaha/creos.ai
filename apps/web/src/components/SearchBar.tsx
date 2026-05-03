import type { ChangeEventHandler } from 'react'
import { SearchIcon } from './Icons'

type SearchBarProps = {
  placeholder: string
  value: string
  onChange: ChangeEventHandler<HTMLInputElement>
}

export function SearchBar({ placeholder, value, onChange }: SearchBarProps) {
  return (
    <label className="flex h-11 items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/80 px-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] backdrop-blur">
      <SearchIcon className="size-4 text-slate-400" />
      <input
        className="w-full border-none bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        onChange={onChange}
        placeholder={placeholder}
        value={value}
      />
    </label>
  )
}
