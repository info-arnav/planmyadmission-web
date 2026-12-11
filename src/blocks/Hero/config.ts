import type { Block } from 'payload'

export const Hero: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  admin: { group: 'Home' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'headlinePre', type: 'text', required: true },
    { name: 'headlineHighlight', type: 'text' },
    { name: 'headlinePost', type: 'text' },
    { name: 'subcopy', type: 'textarea' },
    {
      name: 'buttons',
      type: 'array',
      maxRows: 2,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
        {
          name: 'variant',
          type: 'select',
          defaultValue: 'gradient',
          options: ['gradient', 'light', 'outline'],
        },
      ],
    },
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      admin: { description: 'Optional collage images shown on the right (desktop).' },
    },
  ],
}
