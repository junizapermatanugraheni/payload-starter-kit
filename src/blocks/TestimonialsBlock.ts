import type { Block } from 'payload'

export const TestimonialsBlock: Block = {
  slug: 'testimonials',
  labels: {
    singular: 'Testimonials Slider',
    plural: 'Testimonials Sliders',
  },
  fields: [
    {
      name: 'appearance',
      type: 'group',
      label: 'Appearance Settings',
      fields: [
        {
          name: 'theme',
          type: 'select',
          label: 'Color Theme',
          defaultValue: 'wood',
          options: [
            { label: 'Wood Brown (Product)', value: 'wood' },
            { label: 'Forest Green (Company)', value: 'forest' },
            { label: 'Navy & Coral (Finance)', value: 'navy' },
            { label: 'Neutral & Orange (Sales)', value: 'neutral' },
          ],
        },
      ],
    },
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Eyebrow Label',
      defaultValue: 'Client Stories',
    },
    {
      name: 'headline',
      type: 'text',
      label: 'Headline',
      required: true,
      defaultValue: 'Spaces Our Clients Love Living In',
    },
    {
      name: 'subheadline',
      type: 'textarea',
      label: 'Subheadline',
      defaultValue:
        'Hear from homeowners and business owners who trusted us to bring their interiors to life.',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Testimonial Items',
      minRows: 1,
      maxRows: 8,
      fields: [
        {
          name: 'quote',
          type: 'textarea',
          label: 'Quote',
          required: true,
        },
        {
          name: 'name',
          type: 'text',
          label: 'Client Name',
          required: true,
        },
        {
          name: 'role',
          type: 'text',
          label: 'Role / Location / Company',
          required: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Client Photo',
        },
      ],
    },
  ],
}