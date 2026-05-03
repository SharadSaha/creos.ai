import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type IdeaFilter = 'all' | 'content' | 'offer' | 'system' | 'brand'

type IdeasState = {
  activeFilter: IdeaFilter
  searchQuery: string
  selectedIdeaId: string | null
}

const initialState: IdeasState = {
  activeFilter: 'all',
  searchQuery: '',
  selectedIdeaId: null,
}

const ideasSlice = createSlice({
  initialState,
  name: 'ideas',
  reducers: {
    selectIdea(state, action: PayloadAction<string | null>) {
      state.selectedIdeaId = action.payload
    },
    setIdeaFilter(state, action: PayloadAction<IdeaFilter>) {
      state.activeFilter = action.payload
    },
    setIdeaSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload
    },
  },
})

export const { selectIdea, setIdeaFilter, setIdeaSearchQuery } = ideasSlice.actions
export const ideasReducer = ideasSlice.reducer
