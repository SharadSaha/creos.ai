import { AnimatePresence, motion } from 'framer-motion'
import type { Idea } from '../lib/types'
import { CloseIcon } from './Icons'

type IdeaDetailDrawerProps = {
  idea: Idea | null
  onClose: () => void
}

export function IdeaDetailDrawer({ idea, onClose }: IdeaDetailDrawerProps) {
  return (
    <AnimatePresence>
      {idea ? (
        <>
          <motion.button
            aria-label="Close idea details"
            className="fixed inset-0 z-30 bg-slate-950/20 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            onClick={onClose}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            type="button"
          />
          <motion.aside
            className="fixed inset-x-3 bottom-3 top-auto z-40 max-h-[82vh] overflow-y-auto rounded-[28px] border border-white/70 bg-white/96 p-5 shadow-[0_25px_70px_rgba(15,23,42,0.18)] sm:inset-y-4 sm:right-4 sm:left-auto sm:w-[420px] sm:max-h-none sm:rounded-[32px] sm:p-6"
            initial={{ opacity: 0, x: 24, y: 16 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 24, y: 16 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-indigo-500">
                  {idea.source}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-slate-950">
                  {idea.title}
                </h3>
              </div>
              <button
                className="flex size-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-500"
                onClick={onClose}
                type="button"
              >
                <CloseIcon className="size-4" />
              </button>
            </div>

            <p className="mt-4 text-sm font-medium uppercase tracking-[0.14em] text-slate-400">
              {idea.timestamp}
            </p>
            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600">
              {idea.content}
            </p>

            <section className="mt-6 rounded-[24px] border border-slate-200/80 bg-slate-50/70 p-4">
              <p className="text-sm font-semibold text-slate-900">Suggested next action</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{idea.nextAction}</p>
            </section>

            <section className="mt-6">
              <p className="text-sm font-semibold text-slate-900">Related ideas</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {idea.relatedIdeas.map((relatedIdea) => (
                  <span
                    key={relatedIdea}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600"
                  >
                    {relatedIdea}
                  </span>
                ))}
              </div>
            </section>

            <section className="mt-6">
              <p className="text-sm font-semibold text-slate-900">Tags</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {idea.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  )
}
