import { creosApi } from '../../store/api'
import type { AuthCredentials, AuthResponse } from './types'

export const authApi = creosApi.injectEndpoints({
  endpoints: (builder) => ({
    getCurrentUser: builder.query<AuthResponse, void>({
      providesTags: ['AuthSession'],
      query: () => '/auth/me',
    }),
    login: builder.mutation<AuthResponse, AuthCredentials>({
      invalidatesTags: ['AuthSession'],
      query: (body) => ({
        body,
        method: 'POST',
        url: '/auth/login',
      }),
    }),
    logout: builder.mutation<{ success: boolean }, void>({
      invalidatesTags: ['AuthSession'],
      query: () => ({
        method: 'POST',
        url: '/auth/logout',
      }),
    }),
    logoutAll: builder.mutation<{ success: boolean }, void>({
      invalidatesTags: ['AuthSession'],
      query: () => ({
        method: 'POST',
        url: '/auth/logout-all',
      }),
    }),
    signUp: builder.mutation<AuthResponse, AuthCredentials>({
      invalidatesTags: ['AuthSession'],
      query: (body) => ({
        body,
        method: 'POST',
        url: '/auth/signup',
      }),
    }),
  }),
})

export const {
  useGetCurrentUserQuery,
  useLoginMutation,
  useLogoutAllMutation,
  useLogoutMutation,
  useSignUpMutation,
} = authApi
