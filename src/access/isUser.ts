import type { TypedUser } from 'payload'

import type { User } from '@/payload-types'

export const isUser = (user: TypedUser | null | undefined): user is User =>
  user?.collection === 'users'
