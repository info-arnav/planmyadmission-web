import type { Access } from 'payload'

import { isUser } from './isUser'

export const publishedOrEditor: Access = ({ req: { user } }) =>
  isUser(user) || { _status: { equals: 'published' } }
