import type { Block } from 'payload'

export const FeatureGridBlock: Block = {
  slug: 'featureGrid',
  labels: {
    singular: 'Features Grid',
    plural: 'Features Grids',
  },
  fields: [
    {
      name: 'layoutVariant',
      type: 'select',
      label: 'Layout Design',
      defaultValue: 'grid',
      options: [
        { label: 'Centered Grid (Sales, Company, Finance)', value: 'grid' },
        { label: 'Split Content + Inset Image (Product)', value: 'split-image' },
      ],
    },
    {
      name: 'appearance',
      type: 'group',
      label: 'Appearance Settings',
      fields: [
        {
          name: 'badgeStyle',
          type: 'select',
          label: 'Eyebrow / Badge Style',
          defaultValue: 'company-profile',
          options: [
            { label: 'Sales Growth (Line Left & Right)', value: 'sales-growth' },
            { label: 'Finance Analytics (Peach Pill + Rocket)', value: 'finance-analytics' },
            { label: 'Company Profile (Outline Pill)', value: 'company-profile' },
            { label: 'Product Showcase (Icon Box + Label)', value: 'product-showcase' },
          ],
        },
        {
          name: 'numberBgColor',
          type: 'select',
          label: 'Number Badge Background Color',
          defaultValue: 'neutral',
          options: [
            { label: 'Neutral Gray (Default)', value: 'neutral' },
            { label: 'Dark / Forest (#1a2e26)', value: 'forest' },
            { label: 'Wood Brown (#6A3D04)', value: 'wood' },
            { label: 'Soft Orange (#fff7ed)', value: 'orange' },
            { label: 'Peach (#F3C7AA)', value: 'peach' },
          ],
        },
      ],
    },
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Eyebrow / Badge Text',
      defaultValue: 'Our Core Capabilities',
    },
    {
      name: 'headline',
      type: 'text',
      label: 'Headline',
      required: true,
      defaultValue: 'Sustainable Innovation at Every Scale',
    },
    {
      name: 'subheadline',
      type: 'textarea',
      label: 'Subheadline',
      defaultValue:
        'Backed by 300+ specialists, we deliver energy-efficient solutions trusted by homeowners and forward-thinking enterprises alike.',
    },
    {
      name: 'features',
      type: 'array',
      label: 'Feature Items',
      minRows: 1,
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Feature Title',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Feature Description',
          required: true,
        },
      ],
    },
    // Field gambar hanya muncul jika memilih layout 'split-image'
    {
      name: 'mainImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Main Image (Background Right)',
      admin: {
        condition: (_, siblingData) => siblingData?.layoutVariant === 'split-image',
      },
    },
    {
      name: 'insetImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Inset Image (Bottom Left Corner)',
      admin: {
        condition: (_, siblingData) => siblingData?.layoutVariant === 'split-image',
      },
    },
  ],
}
