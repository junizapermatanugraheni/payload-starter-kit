import type { Block } from 'payload'

export const CtaBannerBlock: Block = {
  slug: 'ctaBanner',
  labels: {
    singular: 'CTA Banner',
    plural: 'CTA Banners',
  },
  fields: [
    {
      name: 'layoutVariant',
      type: 'select',
      label: 'Layout Design',
      defaultValue: 'centered',
      options: [
        { label: 'Centered Banner (Forest / Rounded Full)', value: 'centered' },
        { label: 'Split Overlapping Image (Consulting Style)', value: 'split-overlap' },
      ],
    },
    {
      name: 'appearance',
      type: 'group',
      label: 'Appearance Settings',
      fields: [
        {
          name: 'theme',
          type: 'select',
          label: 'Color Theme',
          defaultValue: 'forest',
          options: [
            { label: 'Forest Green (Company / Finance)', value: 'forest' },
            { label: 'Deep Navy & Coral (Consulting / Corporate)', value: 'navy' },
            { label: 'Wood Brown (Product / Interior)', value: 'wood' },
            { label: 'Neutral Dark & Orange (Sales / Marketing)', value: 'neutral' },
          ],
        },
      ],
    },
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Eyebrow / Accent Text',
      defaultValue: 'Start Your Project',
    },
    {
      name: 'headline',
      type: 'text',
      label: 'Headline',
      required: true,
      defaultValue: 'Ready to Transform Your Space?',
    },
    {
      name: 'subheadline',
      type: 'textarea',
      label: 'Subheadline',
      defaultValue:
        'Book a complimentary 30-minute design consultation to discuss your vision, timeline, and budget with our interior specialists.',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'primaryCtaLabel',
          type: 'text',
          label: 'Primary Button Label',
          defaultValue: 'Schedule a Free Consultation',
        },
        {
          name: 'primaryCtaUrl',
          type: 'text',
          label: 'Primary Button URL',
          defaultValue: '#consultation',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'secondaryCtaLabel',
          type: 'text',
          label: 'Secondary Button Label (Centered Only)',
          admin: {
            condition: (_, siblingData) => siblingData?.layoutVariant === 'centered',
          },
        },
        {
          name: 'secondaryCtaUrl',
          type: 'text',
          label: 'Secondary Button URL',
          admin: {
            condition: (_, siblingData) => siblingData?.layoutVariant === 'centered',
          },
        },
      ],
    },
    {
      name: 'note',
      type: 'text',
      label: 'Small Note Below Buttons (Centered Only)',
      admin: {
        condition: (_, siblingData) => siblingData?.layoutVariant === 'centered',
      },
    },
    // Field gambar hanya muncul jika memilih layout 'split-overlap'
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Overlapping Image',
      admin: {
        condition: (_, siblingData) => siblingData?.layoutVariant === 'split-overlap',
      },
    },
  ],
}
