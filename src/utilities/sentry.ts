import type { init } from '@sentry/nextjs'

const withoutQuery = (value: unknown) => (typeof value === 'string' ? value.split('?')[0] : value)

export const sentryOptions = {
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  enabled: process.env.NODE_ENV === 'production' && Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN),
  tracesSampleRate: 0.1,
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: {
      request: { deny: ['forwarded', '-ip', 'remote-', 'via', '-user'] },
      response: { deny: ['forwarded', '-ip', 'remote-', 'via', '-user'] },
    },
    httpBodies: [],
    urlQueryParams: false,
    stackFrameVariables: false,
    genAI: { inputs: false, outputs: false },
    databaseQueryData: false,
    queues: false,
    graphQL: { document: false, variables: false },
  },
  beforeSend(event) {
    const nextjs = event.contexts?.nextjs
    if (nextjs) nextjs.request_path = withoutQuery(nextjs.request_path)
    return event
  },
  beforeSendSpan(span) {
    for (const [key, value] of Object.entries(span.attributes)) {
      if (key === 'url.query') delete span.attributes[key]
      else if (key.startsWith('http.') || key.startsWith('url.'))
        span.attributes[key] = withoutQuery(value)
    }
    return span
  },
} satisfies Parameters<typeof init>[0]
