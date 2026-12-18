import type { Block } from 'payload'

export const LogoCloudBlock: Block = {
  slug: 'logoCloud',
  labels: {
    singular: 'Logo Cloud (Clients & Partners)',
    plural: 'Logo Clouds',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Header Title',
      defaultValue: 'Trusted by 250+ Architects, Designers & Homeowners',
    },
    {
      name: 'appearance',
      type: 'group',
      label: 'Appearance Settings',
      fields: [
        {
          name: 'paddingSize',
          type: 'select',
          label: 'Horizontal Padding',
          defaultValue: 'default',
          options: [
            { label: 'Default (Compact / Match max-w-7xl)', value: 'default' },
            { label: 'Wide (Full Width / px-12)', value: 'wide' },
          ],
          admin: {
            description: 'Default uses px-80 on desktop, Wide uses px-12.',
          },
        },
        {
          name: 'useBackground',
          type: 'checkbox',
          label: 'Use Background Color (#f8f7f5)',
          defaultValue: true,
        },
      ],
    },
    {
      name: 'logos',
      type: 'array',
      label: 'Client / Partner Logos',
      minRows: 1,
      fields: [
        {
          name: 'name',
          type: 'text',
          label: 'Company Name (Alt Text)',
          required: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Logo Image',
          required: true,
        },
      ],
    },
  ],
}