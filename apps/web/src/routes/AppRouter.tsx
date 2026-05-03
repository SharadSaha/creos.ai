import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '../app/AppShell'
import { CreatePage } from '../features/create/CreatePage'
import { IdeasPage } from '../features/ideas/IdeasPage'
import { InboxPage } from '../features/inbox/InboxPage'
import { TodayPage } from '../features/today/TodayPage'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<Navigate replace to="/inbox" />} />
          <Route path="/inbox" element={<InboxPage />} />
          <Route path="/today" element={<TodayPage />} />
          <Route path="/ideas" element={<IdeasPage />} />
          <Route path="/create" element={<CreatePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
