import { useMemo, useState, type FormEvent } from 'react'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'
import { Navigate } from 'react-router-dom'
import { useGetCurrentUserQuery, useLoginMutation, useSignUpMutation } from './authApi'

type AuthMode = 'login' | 'signup'

function getErrorMessage(error: unknown) {
  if (!isFetchBaseQueryError(error)) {
    return 'Something went wrong. Please try again.'
  }

  const data = error.data as { message?: string } | undefined
  return data?.message ?? 'Something went wrong. Please try again.'
}

function isFetchBaseQueryError(error: unknown): error is FetchBaseQueryError {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function AuthPage() {
  const { data, isLoading } = useGetCurrentUserQuery()
  const [mode, setMode] = useState<AuthMode>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [login, loginState] = useLoginMutation()
  const [signUp, signUpState] = useSignUpMutation()

  const activeMutation = mode === 'login' ? loginState : signUpState
  const errorMessage = useMemo(
    () => getErrorMessage(activeMutation.error),
    [activeMutation.error],
  )

  if (isLoading) {
    return <AuthScreenShell />
  }

  if (data?.user) {
    return <Navigate replace to="/inbox" />
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const payload = {
      email: email.trim(),
      password,
    }

    if (mode === 'login') {
      await login(payload).unwrap()
      return
    }

    await signUp(payload).unwrap()
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(79,70,229,0.15),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.14),_transparent_22%),linear-gradient(180deg,_#f7f8fc_0%,_#eef2ff_100%)] px-4 py-6 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="relative overflow-hidden rounded-[32px] border border-white/70 bg-[linear-gradient(160deg,rgba(15,23,42,0.92),rgba(30,41,59,0.78))] px-6 py-7 text-white shadow-[0_32px_80px_rgba(15,23,42,0.28)] sm:px-8 sm:py-9">
          <div className="absolute inset-x-0 top-0 h-px bg-white/20" />
          <div className="flex h-full flex-col justify-between gap-8">
            <div>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-sky-300">
                Creator OS
              </p>
              <h1 className="mt-5 max-w-xl text-4xl font-semibold tracking-[-0.06em] sm:text-[3.5rem]">
                Run creator operations without letting the inbox run you.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                Secure session-based access for the command layer that keeps inbox,
                ideas, and execution in one place.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                'HTTP-only session cookies with Redis-backed expiry',
                'Session invalidation across devices in one action',
                'Clean module boundaries for auth, domain, and delivery',
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[24px] border border-white/10 bg-white/8 p-4 backdrop-blur"
                >
                  <p className="text-sm leading-6 text-slate-200">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="glass-panel flex items-center justify-center px-5 py-6 sm:px-7 sm:py-8">
          <div className="w-full max-w-md">
            <div className="rounded-full border border-slate-200/80 bg-white/80 p-1 shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
              <div className="grid grid-cols-2 gap-1">
                {(['login', 'signup'] as const).map((item) => {
                  const isActive = item === mode

                  return (
                    <button
                      key={item}
                      className={[
                        'rounded-full px-4 py-2.5 text-sm font-medium capitalize transition',
                        isActive
                          ? 'bg-slate-950 text-white shadow-[0_12px_30px_rgba(15,23,42,0.18)]'
                          : 'text-slate-500 hover:text-slate-900',
                      ].join(' ')}
                      onClick={() => setMode(item)}
                      type="button"
                    >
                      {item === 'signup' ? 'Sign up' : 'Login'}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-8">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-indigo-600">
                {mode === 'login' ? 'Welcome back' : 'Create account'}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-slate-950">
                {mode === 'login' ? 'Login to Creos' : 'Set up your workspace'}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                {mode === 'login'
                  ? 'Use your email and password to restore your active session.'
                  : 'Create a secure account. Sessions are tracked per device and can be revoked globally.'}
              </p>
            </div>

            <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">Email</span>
                <input
                  autoComplete="email"
                  className="w-full rounded-[20px] border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  required
                  type="email"
                  value={email}
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">Password</span>
                <input
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  className="w-full rounded-[20px] border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={mode === 'login' ? 'Enter your password' : 'At least 8 characters'}
                  required
                  type="password"
                  value={password}
                />
              </label>

              {mode === 'signup' ? (
                <p className="rounded-[18px] border border-slate-200/80 bg-slate-50 px-4 py-3 text-xs leading-5 text-slate-500">
                  Passwords require at least 8 characters, with uppercase, lowercase,
                  and a number.
                </p>
              ) : null}

              {activeMutation.error ? (
                <p className="rounded-[18px] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {errorMessage}
                </p>
              ) : null}

              <button
                className="w-full rounded-[20px] bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(15,23,42,0.18)] transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
                disabled={activeMutation.isLoading}
                type="submit"
              >
                {activeMutation.isLoading
                  ? 'Please wait...'
                  : mode === 'login'
                    ? 'Login'
                    : 'Create account'}
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  )
}

function AuthScreenShell() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[linear-gradient(180deg,_#f7f8fc_0%,_#eef2ff_100%)] px-4">
      <div className="glass-panel w-full max-w-md px-6 py-8 text-center sm:px-8">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-indigo-600">
          Creos
        </p>
        <p className="mt-4 text-sm text-slate-500">Restoring your session…</p>
      </div>
    </div>
  )
}
