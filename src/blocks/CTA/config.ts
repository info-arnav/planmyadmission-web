import type { Block } from 'payload'

export const CTA: Block = {
  slug: 'cta',
  interfaceName: 'CTABlock',
  admin: { group: 'Shared' },
  fields: [
    { name: 'heading', type: 'text', required: true },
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
          defaultValue: 'light',
          options: ['light', 'outline'],
        },
      ],
    },
  ],
}
