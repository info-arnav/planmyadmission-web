import * as Sentry from '@sentry/nextjs'

import { sentryOptions } from '@/utilities/sentry'

Sentry.init(sentryOptions)

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart
