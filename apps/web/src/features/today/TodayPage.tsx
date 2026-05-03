import { PageHeader } from '../../components/PageHeader'
import { OpenLoopCard } from '../../components/OpenLoopCard'
import { SignalCard } from '../../components/SignalCard'
import { TodayPriorityCard } from '../../components/TodayPriorityCard'
import { openLoopItems, priorityItems, signalItems } from '../../mock/today'

export function TodayPage() {
  return (
    <div className="flex h-full flex-col">
      <PageHeader
        eyebrow="Today"
        title="A calm command center for the day"
        description="Work the small set of moves that meaningfully change pipeline, creative throughput, and follow-up quality."
      />

      <div className="space-y-8 px-5 py-6 sm:px-7 lg:px-8 lg:py-8">
        <section>
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold tracking-[-0.03em] text-slate-950">
                Today&apos;s Priorities
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Keep the list short enough to finish with quality.
              </p>
            </div>
          </div>
          <div className="mt-4 grid gap-4 xl:grid-cols-4">
            {priorityItems.map((item) => (
              <TodayPriorityCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[minmax(0,0.9fr)_minmax(320px,0.7fr)]">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.03em] text-slate-950">
              Open Loops
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Unresolved tasks that should not silently drift.
            </p>
            <div className="mt-4 space-y-3">
              {openLoopItems.map((item) => (
                <OpenLoopCard key={item.id} item={item} />
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold tracking-[-0.03em] text-slate-950">
              Signals
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Quiet intelligence pulled from recurring themes and recent activity.
            </p>
            <div className="mt-4 space-y-3">
              {signalItems.map((item) => (
                <SignalCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
