import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '../app/AppShell'
import { AuthPage } from '../features/auth/AuthPage'
import { useGetCurrentUserQuery } from '../features/auth/authApi'
import { CreatePage } from '../features/create/CreatePage'
import { IdeasPage } from '../features/ideas/IdeasPage'
import { InboxPage } from '../features/inbox/InboxPage'
import { TodayPage } from '../features/today/TodayPage'

export function AppRouter() {
  const { data, isLoading } = useGetCurrentUserQuery()

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[linear-gradient(180deg,_#f7f8fc_0%,_#eef2ff_100%)] px-4">
        <div className="glass-panel w-full max-w-sm px-6 py-8 text-center">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-indigo-600">
            Creos
          </p>
          <p className="mt-4 text-sm text-slate-500">Checking your session…</p>
        </div>
      </div>
    )
  }

  const isAuthenticated = Boolean(data?.user)

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/auth"
          element={isAuthenticated ? <Navigate replace to="/inbox" /> : <AuthPage />}
        />
        <Route
          element={isAuthenticated ? <AppShell /> : <Navigate replace to="/auth" />}
        >
          <Route index element={<Navigate replace to="/inbox" />} />
          <Route path="/inbox" element={<InboxPage />} />
          <Route path="/today" element={<TodayPage />} />
          <Route path="/ideas" element={<IdeasPage />} />
          <Route path="/create" element={<CreatePage />} />
        </Route>
        <Route
          path="*"
          element={<Navigate replace to={isAuthenticated ? '/inbox' : '/auth'} />}
        />
      </Routes>
    </BrowserRouter>
  )
}
