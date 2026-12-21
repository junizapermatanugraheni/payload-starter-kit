import type { Block } from 'payload'

export const StepsListBlock: Block = {
  slug: 'stepsList',
  labels: {
    singular: 'How It Works (Steps List)',
    plural: 'How It Works (Steps Lists)',
  },
  fields: [
    {
      name: 'appearance',
      type: 'group',
      label: 'Appearance Settings',
      fields: [
        {
          name: 'stepColor',
          type: 'select',
          label: 'Step Accent Color',
          defaultValue: 'violet',
          options: [
            { label: 'Violet (Default / Tech)', value: 'violet' },
            { label: 'Forest Green (Company)', value: 'forest' },
            { label: 'Wood Brown (Product)', value: 'wood' },
            { label: 'Orange (Sales)', value: 'orange' },
            { label: 'Navy & Coral (Finance)', value: 'navy' },
          ],
        },
        {
          name: 'backgroundColor',
          type: 'select',
          label: 'Section Background Color',
          defaultValue: 'cream',
          options: [
            { label: 'Warm Cream (#FAF9F5)', value: 'cream' },
            { label: 'Pure White (#FFFFFF)', value: 'white' },
            { label: 'Soft Gray (#F8FAFC)', value: 'slate' },
            { label: 'Soft Peach (#FDF4EE)', value: 'peach' },
            { label: 'Soft Sage (#F1F5F2)', value: 'sage' },
          ],
        },
      ],
    },
    {
      name: 'headline',
      type: 'textarea',
      label: 'Headline (Supports line breaks)',
      required: true,
      defaultValue: 'Live in 21 days,\nnot 21 weeks.',
    },
    {
      name: 'subheadline',
      type: 'textarea',
      label: 'Subheadline',
      defaultValue:
        'A fixed four-stage build. You see a working agent at the end of week two — and you only sign off when the numbers hold.',
    },
    {
      name: 'steps',
      type: 'array',
      label: 'Step Items',
      minRows: 2,
      maxRows: 6,
      fields: [
        {
          name: 'meta',
          type: 'text',
          label: 'Meta Label (e.g. WEEK 0 / STEP 1)',
          required: true,
        },
        {
          name: 'title',
          type: 'text',
          label: 'Step Title',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Step Description',
          required: true,
        },
      ],
    },
  ],
}
