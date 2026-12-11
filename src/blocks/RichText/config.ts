import type { Block } from 'payload'

export const RichText: Block = {
  slug: 'richText',
  interfaceName: 'RichTextBlock',
  admin: { group: 'Shared' },
  fields: [
    { name: 'content', type: 'richText', required: true },
    {
      name: 'theme',
      type: 'select',
      defaultValue: 'light',
      options: ['light', 'dark'],
    },
  ],
}
