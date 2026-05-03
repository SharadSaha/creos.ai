import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { inboxThreads } from '../../mock/inbox'

export type InboxFilter = 'all' | 'new' | 'needsReply' | 'negotiating' | 'closed'

type InboxState = {
  activeFilter: InboxFilter
  searchQuery: string
  selectedThreadId: string
}

const initialState: InboxState = {
  activeFilter: 'all',
  searchQuery: '',
  selectedThreadId: inboxThreads[0]?.id ?? '',
}

const inboxSlice = createSlice({
  initialState,
  name: 'inbox',
  reducers: {
    selectThread(state, action: PayloadAction<string>) {
      state.selectedThreadId = action.payload
    },
    setActiveFilter(state, action: PayloadAction<InboxFilter>) {
      state.activeFilter = action.payload
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload
    },
  },
})

export const { selectThread, setActiveFilter, setSearchQuery } = inboxSlice.actions
export const inboxReducer = inboxSlice.reducer
