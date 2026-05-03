import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { CreateIcon, IdeasIcon, InboxIcon, TodayIcon } from './Icons'

const navItems = [
  { icon: InboxIcon, label: 'Inbox', to: '/inbox' },
  { icon: TodayIcon, label: 'Today', to: '/today' },
  { icon: IdeasIcon, label: 'Ideas', to: '/ideas' },
  { icon: CreateIcon, label: 'Create', to: '/create' },
]

export function Sidebar() {
  return (
    <aside className="sticky top-0 z-20 border-b border-white/70 bg-[#f4f5f8]/95 px-4 py-4 backdrop-blur lg:h-[calc(100vh-2rem)] lg:w-[268px] lg:rounded-[28px] lg:border lg:border-white/70 lg:bg-white/70 lg:p-5 lg:shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
      <div className="flex items-center justify-between lg:block">
        <div>
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-indigo-600">
            Creator OS
          </p>
          <p className="mt-2 text-[1.55rem] font-semibold tracking-[-0.06em] text-slate-950">
            Creos
          </p>
          <p className="mt-1 hidden text-sm leading-6 text-slate-500 lg:block">
            A calm command layer for creator ops, relationships, and output.
          </p>
        </div>
      </div>

      <nav className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:mt-8 lg:flex-col lg:overflow-visible">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            className="relative"
            to={item.to}
          >
            {({ isActive }) => (
              <motion.span
                className={[
                  'relative flex min-w-[108px] items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors lg:min-w-0',
                  isActive
                    ? 'text-slate-950'
                    : 'text-slate-500 hover:bg-white/80 hover:text-slate-900',
                ].join(' ')}
                layout
              >
                {isActive ? (
                  <motion.span
                    layoutId="active-nav"
                    className="absolute inset-0 rounded-2xl border border-indigo-100 bg-white shadow-[0_12px_30px_rgba(15,23,42,0.08)]"
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                  />
                ) : null}
                <item.icon className="relative z-10 size-4.5" />
                <span className="relative z-10">{item.label}</span>
              </motion.span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-8 hidden rounded-[24px] border border-slate-200/80 bg-[linear-gradient(180deg,rgba(79,70,229,0.1),rgba(79,70,229,0.02))] p-4 lg:block">
        <p className="text-sm font-medium text-slate-900">Daily focus</p>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          3 replies are ready to convert. Clear the inbox before moving to create.
        </p>
      </div>
    </aside>
  )
}
