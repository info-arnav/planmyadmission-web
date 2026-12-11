import type { CollectionConfig } from 'payload'

import { isEditor } from '@/access/isEditor'
import { slugField } from '@/fields/slug'

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'slug'] },
  access: {
    read: () => true,
    create: isEditor,
    update: isEditor,
    delete: isEditor,
  },
  fields: [{ name: 'title', type: 'text', required: true }, slugField('title')],
}
