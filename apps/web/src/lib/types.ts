export type ThreadStatus = 'new' | 'needsReply' | 'negotiating' | 'closed' | 'replied'

export type ThreadSummaryItem = {
  label: string
  value: string
}

export type ThreadMessage = {
  id: string
  author: string
  body: string
  role: 'sender' | 'me'
  timestamp: string
}

export type Thread = {
  id: string
  sender: string
  senderRole: string
  subject: string
  preview: string
  dateLabel: string
  timestamp: string
  status: ThreadStatus
  source: string
  summary: ThreadSummaryItem[]
  dealInsight: string
  nextStep: string
  messages: ThreadMessage[]
}

export type PriorityItem = {
  id: string
  title: string
  category: string
  description: string
  status: string
  progress: number
}

export type OpenLoopItem = {
  id: string
  title: string
  description: string
  kind: string
  meta: string
}

export type SignalItem = {
  id: string
  type: string
  title: string
  description: string
}

export type Idea = {
  id: string
  category: 'content' | 'offer' | 'system' | 'brand'
  title: string
  excerpt: string
  content: string
  tags: string[]
  source: string
  timestamp: string
  relevance: number
  relatedIdeas: string[]
  nextAction: string
}
