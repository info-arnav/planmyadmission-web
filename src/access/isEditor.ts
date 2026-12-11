import type { Access, FieldAccess } from 'payload'

import { isUser } from './isUser'

export const isEditor: Access = ({ req: { user } }) => isUser(user)

export const isEditorField: FieldAccess = ({ req: { user } }) => isUser(user)
