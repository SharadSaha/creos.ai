import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { useGetCurrentUserQuery, useLogoutAllMutation, useLogoutMutation } from '../features/auth/authApi'
import { CreateIcon, IdeasIcon, InboxIcon, TodayIcon } from './Icons'

const navItems = [
  { icon: InboxIcon, label: 'Inbox', to: '/inbox' },
  { icon: TodayIcon, label: 'Today', to: '/today' },
  { icon: IdeasIcon, label: 'Ideas', to: '/ideas' },
  { icon: CreateIcon, label: 'Create', to: '/create' },
]

export function Sidebar() {
  const { data } = useGetCurrentUserQuery()
  const [logout, logoutState] = useLogoutMutation()
  const [logoutAll, logoutAllState] = useLogoutAllMutation()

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

      <div className="mt-6 hidden rounded-[24px] border border-slate-200/80 bg-white/80 p-4 lg:block">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-slate-400">
          Session
        </p>
        <p className="mt-2 truncate text-sm font-medium text-slate-900">
          {data?.user.email ?? 'Unknown user'}
        </p>
        <p className="mt-1 text-sm leading-6 text-slate-500">
          Session expiry is refreshed on authenticated activity.
        </p>

        <div className="mt-4 space-y-2">
          <button
            className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={logoutState.isLoading || logoutAllState.isLoading}
            onClick={() => void logout()}
            type="button"
          >
            {logoutState.isLoading ? 'Logging out...' : 'Logout'}
          </button>
          <button
            className="w-full rounded-2xl bg-slate-950 px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
            disabled={logoutState.isLoading || logoutAllState.isLoading}
            onClick={() => void logoutAll()}
            type="button"
          >
            {logoutAllState.isLoading ? 'Revoking sessions...' : 'Logout all devices'}
          </button>
        </div>
      </div>
    </aside>
  )
}
