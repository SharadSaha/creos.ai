import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const apiBaseUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api'

export const creosApi = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: apiBaseUrl,
    credentials: 'include',
  }),
  endpoints: () => ({}),
  reducerPath: 'creosApi',
  tagTypes: ['AuthSession', 'InboxThread', 'Idea', 'Priority'],
})
