import { startTransition, useDeferredValue, useMemo } from 'react'
import { FilterChips } from '../../components/FilterChips'
import { IdeaCard } from '../../components/IdeaCard'
import { IdeaDetailDrawer } from '../../components/IdeaDetailDrawer'
import { PageHeader } from '../../components/PageHeader'
import { SearchBar } from '../../components/SearchBar'
import { ideas } from '../../mock/ideas'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  selectIdea,
  setIdeaFilter,
  setIdeaSearchQuery,
  type IdeaFilter,
} from './ideasSlice'

const filterOptions: { label: string; value: IdeaFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Content', value: 'content' },
  { label: 'Offer', value: 'offer' },
  { label: 'System', value: 'system' },
  { label: 'Brand', value: 'brand' },
]

export function IdeasPage() {
  const dispatch = useAppDispatch()
  const { activeFilter, searchQuery, selectedIdeaId } = useAppSelector(
    (state) => state.ideas,
  )
  const deferredQuery = useDeferredValue(searchQuery)

  const filteredIdeas = useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLowerCase()

    return ideas.filter((idea) => {
      const matchesFilter = activeFilter === 'all' ? true : idea.category === activeFilter
      const matchesQuery =
        normalizedQuery.length === 0
          ? true
          : [idea.title, idea.excerpt, idea.content, idea.tags.join(' ')]
              .join(' ')
              .toLowerCase()
              .includes(normalizedQuery)

      return matchesFilter && matchesQuery
    })
  }, [activeFilter, deferredQuery])

  const selectedIdea =
    filteredIdeas.find((idea) => idea.id === selectedIdeaId) ??
    ideas.find((idea) => idea.id === selectedIdeaId) ??
    null

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        eyebrow="Ideas"
        title="A refined vault for sharp, reusable thinking"
        description="Capture promising fragments, score them quickly, and keep a clear line between raw thought and what deserves production attention."
      />

      <div className="px-5 py-6 sm:px-7 lg:px-8 lg:py-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="w-full max-w-xl">
            <SearchBar
              onChange={(event) => dispatch(setIdeaSearchQuery(event.target.value))}
              placeholder="Search ideas, tags, or source context"
              value={searchQuery}
            />
          </div>
          <FilterChips
            activeValue={activeFilter}
            onChange={(value) => {
              startTransition(() => {
                dispatch(setIdeaFilter(value))
              })
            }}
            options={filterOptions}
          />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {filteredIdeas.map((idea) => (
            <IdeaCard
              key={idea.id}
              idea={idea}
              onSelect={() => {
                startTransition(() => {
                  dispatch(selectIdea(idea.id))
                })
              }}
            />
          ))}
        </div>
      </div>

      <IdeaDetailDrawer
        idea={selectedIdea}
        onClose={() => dispatch(selectIdea(null))}
      />
    </div>
  )
}
