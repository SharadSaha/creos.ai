import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

type TodayState = {
  highlightedPriorityId: string
}

const initialState: TodayState = {
  highlightedPriorityId: 'priority-1',
}

const todaySlice = createSlice({
  initialState,
  name: 'today',
  reducers: {
    setHighlightedPriority(state, action: PayloadAction<string>) {
      state.highlightedPriorityId = action.payload
    },
  },
})

export const { setHighlightedPriority } = todaySlice.actions
export const todayReducer = todaySlice.reducer
