import type { CollectionConfig } from 'payload'

import { isEditor } from '@/access/isEditor'
import { serviceScopes } from '@/constants/serviceAccounts'

export const ServiceAccounts: CollectionConfig = {
  slug: 'service-accounts',
  auth: {
    disableLocalStrategy: true,
    useAPIKey: true,
  },
  admin: {
    useAsTitle: 'label',
    defaultColumns: ['label', 'scopes'],
  },
  access: {
    read: isEditor,
    create: isEditor,
    update: isEditor,
    delete: isEditor,
  },
  fields: [
    { name: 'label', type: 'text', required: true },
    {
      name: 'scopes',
      type: 'select',
      hasMany: true,
      required: true,
      options: [...serviceScopes],
      saveToJWT: true,
    },
  ],
}
