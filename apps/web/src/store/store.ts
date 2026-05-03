import { configureStore } from '@reduxjs/toolkit'
import { createReducer } from '../features/create/createSlice'
import { ideasReducer } from '../features/ideas/ideasSlice'
import { inboxReducer } from '../features/inbox/inboxSlice'
import { todayReducer } from '../features/today/todaySlice'
import { creosApi } from './api'

export const store = configureStore({
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(creosApi.middleware),
  reducer: {
    [creosApi.reducerPath]: creosApi.reducer,
    create: createReducer,
    ideas: ideasReducer,
    inbox: inboxReducer,
    today: todayReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
