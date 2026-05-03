import { createSlice } from '@reduxjs/toolkit'

const createSliceState = createSlice({
  initialState: {
    composerReady: false,
  },
  name: 'create',
  reducers: {},
})

export const createReducer = createSliceState.reducer
