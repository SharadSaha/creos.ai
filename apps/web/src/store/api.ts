import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'

export const creosApi = createApi({
  baseQuery: fakeBaseQuery(),
  endpoints: () => ({}),
  reducerPath: 'creosApi',
  tagTypes: ['InboxThread', 'Idea', 'Priority'],
})
