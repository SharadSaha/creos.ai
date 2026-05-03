import type { ThreadMessage } from '../lib/types'

type MessageTimelineProps = {
  messages: ThreadMessage[]
}

export function MessageTimeline({ messages }: MessageTimelineProps) {
  return (
    <div className="space-y-4">
      {messages.map((message) => {
        const isMe = message.role === 'me'

        return (
          <article
            key={message.id}
            className={[
              'rounded-[24px] border px-4 py-4 shadow-[0_10px_25px_rgba(15,23,42,0.04)] sm:px-5',
              isMe
                ? 'border-indigo-100 bg-indigo-50/90'
                : 'border-slate-200/90 bg-white/90',
            ].join(' ')}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">{message.author}</p>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
                  {isMe ? 'Creos draft' : 'Incoming'}
                </p>
              </div>
              <p className="text-xs font-medium text-slate-400">{message.timestamp}</p>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-600">
              {message.body}
            </p>
          </article>
        )
      })}
    </div>
  )
}
