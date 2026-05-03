import { AnimatePresence, motion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from '../components/Sidebar'

const pageTransition = {
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 12 },
  initial: { opacity: 0, y: 12 },
  transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const },
}

export function AppShell() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(79,70,229,0.08),_transparent_28%),linear-gradient(180deg,_#f7f8fc_0%,_#f4f5f8_100%)] text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col lg:flex-row lg:px-4 lg:py-4">
        <Sidebar />
        <main className="min-h-screen flex-1 px-4 pb-4 pt-0 sm:px-6 lg:min-h-0 lg:pl-4 lg:pr-0 lg:pt-0">
          <div className="glass-panel min-h-full overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div key={location.pathname} {...pageTransition} className="min-h-full">
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  )
}
