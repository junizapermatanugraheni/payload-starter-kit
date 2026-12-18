import type { Block } from 'payload'

const isPreset = (presets: string[]) => (_data: unknown, siblingData: Record<string, unknown>) =>
  presets.includes(siblingData?.designPreset as string)

export const HeroBlock: Block = {
  slug: 'hero',
  labels: {
    singular: 'Hero Section',
    plural: 'Hero Sections',
  },
  fields: [
    {
      name: 'designPreset',
      label: 'Pilih Template Desain Hero',
      type: 'select',
      required: true,
      defaultValue: 'sales-growth',
      options: [
        { label: 'Hero - Sales & Growth', value: 'sales-growth' },
        { label: 'Hero - Finance & Analytics', value: 'finance-analytics' },
        { label: 'Hero - Company Profile', value: 'company-profile' },
        { label: 'Hero - Product Showcase', value: 'product-showcase' },
      ],
    },

    // --- FIELD UMUM ---
    { name: 'badgeText', type: 'text', required: true },
    { name: 'headline', type: 'text', required: true },
    { name: 'subheadline', type: 'textarea' },
    {
      name: 'primaryCta',
      type: 'group',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
      ],
    },

    // --- FIELD KHUSUS: SALES & FINANCE ---
    {
      name: 'secondaryCta',
      type: 'group',
      admin: { condition: isPreset(['sales-growth', 'finance-analytics']) },
      fields: [
        { name: 'label', type: 'text' },
        { name: 'href', type: 'text' },
        {
          name: 'duration',
          type: 'text',
          admin: {
            description: 'Contoh: 2 min',
            condition: isPreset(['finance-analytics']),
          },
        },
      ],
    },

    // --- BACKGROUND IMAGE: COMPANY & PRODUCT ---
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      admin: { condition: isPreset(['company-profile', 'product-showcase']) },
    },

    // --- KHUSUS: SALES GROWTH ---
    {
      name: 'leftMedia',
      type: 'upload',
      relationTo: 'media',
      admin: { condition: isPreset(['sales-growth']) },
    },
    {
      name: 'rightMedia',
      type: 'upload',
      relationTo: 'media',
      admin: { condition: isPreset(['sales-growth']) },
    },
    {
      name: 'trustedTitle',
      type: 'text',
      admin: { condition: isPreset(['sales-growth']) },
    },
    {
      name: 'clientLogos',
      type: 'array',
      admin: { condition: isPreset(['sales-growth']) },
      fields: [
        { name: 'logo', type: 'upload', relationTo: 'media', required: true },
        { name: 'alt', type: 'text' },
      ],
    },

    // --- KHUSUS: PRODUCT SHOWCASE (3 Kolom Stats) ---
    {
      name: 'stats',
      type: 'array',
      maxRows: 3,
      admin: { condition: isPreset(['product-showcase']) },
      fields: [
        { name: 'value', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
      ],
    },

    {
      name: 'portraitWoman',
      type: 'upload',
      relationTo: 'media',
      admin: { condition: isPreset(['finance-analytics']) },
    },
    {
      name: 'portraitMan',
      type: 'upload',
      relationTo: 'media',
      admin: { condition: isPreset(['finance-analytics']) },
    },
    {
      name: 'employeeCard',
      type: 'group',
      admin: { condition: isPreset(['company-profile']) },
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'label', type: 'text', defaultValue: 'Our People' },
        { name: 'value', type: 'text', defaultValue: '300+ Employees' },
        { name: 'description', type: 'textarea' },
      ],
    },
    {
      name: 'customerCard',
      type: 'group',
      admin: { condition: isPreset(['company-profile']) },
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'label', type: 'text', defaultValue: 'Happy Customers' },
        { name: 'value', type: 'text', defaultValue: '1,240+' },
        { name: 'rating', type: 'text', defaultValue: '★ 4.9 / 5' },
      ],
    },
    {
      name: 'savingsCard',
      type: 'group',
      admin: { condition: isPreset(['company-profile']) },
      fields: [
        { name: 'label', type: 'text', defaultValue: 'Avg. Savings' },
        { name: 'value', type: 'text', defaultValue: '$43.88K' },
        { name: 'trend', type: 'text', defaultValue: '+38% ↑' },
      ],
    },
  ],
}
