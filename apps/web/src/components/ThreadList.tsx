import { AnimatePresence } from 'framer-motion'
import type { Thread } from '../lib/types'
import { ThreadItem } from './ThreadItem'

type ThreadListProps = {
  selectedThreadId: string
  threads: Thread[]
  onSelect: (threadId: string) => void
}

export function ThreadList({
  selectedThreadId,
  threads,
  onSelect,
}: ThreadListProps) {
  return (
    <div className="space-y-2.5">
      <AnimatePresence initial={false}>
        {threads.map((thread) => (
          <ThreadItem
            key={thread.id}
            isSelected={thread.id === selectedThreadId}
            onSelect={() => onSelect(thread.id)}
            thread={thread}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
