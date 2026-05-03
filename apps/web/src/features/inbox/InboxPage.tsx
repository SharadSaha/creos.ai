import { startTransition, useDeferredValue, useMemo } from 'react'
import { FilterChips } from '../../components/FilterChips'
import { MessageDetailPanel } from '../../components/MessageDetailPanel'
import { PageHeader } from '../../components/PageHeader'
import { SearchBar } from '../../components/SearchBar'
import { ThreadList } from '../../components/ThreadList'
import { inboxThreads } from '../../mock/inbox'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  selectThread,
  setActiveFilter,
  setSearchQuery,
  type InboxFilter,
} from './inboxSlice'

const filterOptions: { label: string; value: InboxFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'New', value: 'new' },
  { label: 'Needs Reply', value: 'needsReply' },
  { label: 'Negotiating', value: 'negotiating' },
  { label: 'Closed', value: 'closed' },
]

export function InboxPage() {
  const dispatch = useAppDispatch()
  const { activeFilter, searchQuery, selectedThreadId } = useAppSelector(
    (state) => state.inbox,
  )
  const deferredQuery = useDeferredValue(searchQuery)

  const visibleThreads = useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLowerCase()

    return inboxThreads.filter((thread) => {
      const matchesFilter =
        activeFilter === 'all' ? true : thread.status === activeFilter
      const matchesQuery =
        normalizedQuery.length === 0
          ? true
          : [thread.sender, thread.subject, thread.preview]
              .join(' ')
              .toLowerCase()
              .includes(normalizedQuery)

      return matchesFilter && matchesQuery
    })
  }, [activeFilter, deferredQuery])

  const selectedThread =
    visibleThreads.find((thread) => thread.id === selectedThreadId) ??
    visibleThreads[0] ??
    inboxThreads[0]

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        eyebrow="Inbox"
        title="Relationship flow at a glance"
        description="Prioritize inbound brand conversations, skim what matters, and move opportunities forward without losing context."
      />

      <div className="grid flex-1 gap-0 lg:grid-cols-[390px_minmax(0,1fr)]">
        <section className="border-b border-slate-200/80 px-4 py-4 sm:px-6 lg:border-b-0 lg:border-r lg:px-5">
          <div className="space-y-4">
            <SearchBar
              onChange={(event) => dispatch(setSearchQuery(event.target.value))}
              placeholder="Search threads, brands, or context"
              value={searchQuery}
            />
            <FilterChips
              activeValue={activeFilter}
              onChange={(value) => {
                startTransition(() => {
                  dispatch(setActiveFilter(value))
                })
              }}
              options={filterOptions}
            />
          </div>
          <div className="mt-5">
            <ThreadList
              onSelect={(threadId) => {
                startTransition(() => {
                  dispatch(selectThread(threadId))
                })
              }}
              selectedThreadId={selectedThread?.id ?? ''}
              threads={visibleThreads}
            />
          </div>
        </section>

        <section className="min-w-0">
          {selectedThread ? <MessageDetailPanel thread={selectedThread} /> : null}
        </section>
      </div>
    </div>
  )
}
