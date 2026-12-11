import type { Field } from 'payload'

export const linkField = (overrides: Partial<Field> = {}): Field =>
  ({
    name: 'link',
    type: 'group',
    fields: [
      {
        name: 'label',
        type: 'text',
        required: true,
      },
      {
        name: 'url',
        type: 'text',
        required: true,
      },
      {
        name: 'newTab',
        type: 'checkbox',
        defaultValue: false,
      },
    ],
    ...overrides,
  }) as Field
