import type { Thread } from '../lib/types'
import { ActionButton } from './ActionButton'
import {
  ArchiveIcon,
  ArrowRightIcon,
  CheckIcon,
  NoteIcon,
  ReplyIcon,
  SparkIcon,
} from './Icons'
import { MessageTimeline } from './MessageTimeline'
import { StatusBadge } from './StatusBadge'

type MessageDetailPanelProps = {
  thread: Thread
}

export function MessageDetailPanel({ thread }: MessageDetailPanelProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-slate-200/80 px-5 py-5 sm:px-7 lg:px-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-lg font-semibold tracking-[-0.03em] text-slate-950">
                {thread.sender}
              </p>
              <StatusBadge status={thread.status} />
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-slate-950">
              {thread.subject}
            </h2>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
              <span>{thread.source}</span>
              <span>{thread.timestamp}</span>
              <span>{thread.senderRole}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <ActionButton icon={<ReplyIcon className="size-4" />} label="Draft reply" tone="accent" />
            <ActionButton icon={<CheckIcon className="size-4" />} label="Mark replied" />
            <ActionButton icon={<ArrowRightIcon className="size-4" />} label="Move to negotiating" />
            <ActionButton icon={<ArchiveIcon className="size-4" />} label="Archive" />
            <ActionButton icon={<NoteIcon className="size-4" />} label="Add note" />
          </div>
        </div>
      </div>

      <div className="grid gap-5 px-5 py-5 sm:px-7 lg:grid-cols-[minmax(0,0.92fr)_minmax(280px,0.56fr)] lg:px-8">
        <section className="rounded-[28px] border border-slate-200/80 bg-white/90 p-5 shadow-[0_16px_40px_rgba(15,23,42,0.04)]">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <SparkIcon className="size-4.5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">AI Summary</p>
              <p className="text-sm text-slate-500">Extracted deal context and next best move.</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {thread.summary.map((item) => (
              <div
                key={item.label}
                className="rounded-[22px] border border-slate-200/70 bg-slate-50/80 p-4"
              >
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  {item.label}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        <aside className="rounded-[28px] border border-slate-200/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(244,245,248,0.92))] p-5 shadow-[0_16px_40px_rgba(15,23,42,0.04)]">
          <p className="text-sm font-semibold text-slate-900">Deal posture</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">{thread.dealInsight}</p>
          <div className="mt-5 rounded-[22px] border border-indigo-100 bg-indigo-50/80 p-4">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-indigo-500">
              Recommended next step
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-700">{thread.nextStep}</p>
          </div>
        </aside>
      </div>

      <div className="px-5 pb-6 sm:px-7 lg:px-8 lg:pb-8">
        <MessageTimeline messages={thread.messages} />
      </div>
    </div>
  )
}
