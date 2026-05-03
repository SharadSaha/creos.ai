import { ArrowRightIcon, SparkIcon } from './Icons'

export function CreateEmptyState() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(320px,0.58fr)]">
      <section className="rounded-[32px] border border-slate-200/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(244,245,248,0.96))] p-6 shadow-[0_24px_60px_rgba(15,23,42,0.06)] sm:p-8">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-indigo-500">
          Future Studio
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-slate-950">
          Create is being shaped as a focused production room.
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
          Drafts, outlines, repurposing flows, and final publishing controls will
          live here. The surface is intentionally quiet until creation workflows are
          connected.
        </p>

        <div className="mt-8 rounded-[28px] border border-slate-200/80 bg-white/90 p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <SparkIcon className="size-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Composer shell</p>
              <p className="text-sm text-slate-500">Reserved for briefs, drafts, and content ops.</p>
            </div>
          </div>
          <div className="mt-5 space-y-3">
            <div className="h-12 rounded-2xl bg-slate-100" />
            <div className="h-28 rounded-[24px] bg-[linear-gradient(135deg,rgba(79,70,229,0.12),rgba(79,70,229,0.02))]" />
            <div className="grid grid-cols-3 gap-3">
              <div className="h-10 rounded-2xl bg-slate-100" />
              <div className="h-10 rounded-2xl bg-slate-100" />
              <div className="h-10 rounded-2xl bg-slate-100" />
            </div>
          </div>
        </div>
      </section>

      <aside className="rounded-[32px] border border-slate-200/80 bg-white/90 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.05)] sm:p-7">
        <p className="text-sm font-semibold text-slate-900">What will land here</p>
        <div className="mt-5 space-y-3">
          {[
            'Idea-to-outline conversion',
            'Brand-safe post drafting',
            'Cross-platform content repurposing',
            'Approval-ready preview states',
          ].map((item) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-[22px] border border-slate-200/70 bg-slate-50/70 px-4 py-3"
            >
              <span className="text-sm text-slate-600">{item}</span>
              <ArrowRightIcon className="size-4 text-slate-300" />
            </div>
          ))}
        </div>
      </aside>
    </div>
  )
}
