import type { CollectionConfig } from 'payload'
import { HeroBlock } from '../blocks/HeroBlock'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  fields: [
    {
      name: 'title',
      label: 'Judul Halaman',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      label: 'Slug URL',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        description:
          'Contoh: home atau promo-ramadhan (nanti diakses di /home atau /promo-ramadhan)',
      },
    },
    {
      name: 'layout',
      label: 'Susunan Section Halaman',
      type: 'blocks',
      required: true,
      blocks: [HeroBlock],
    },
  ],
}
