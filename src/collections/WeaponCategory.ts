import { CollectionConfig } from 'payload'

export const WeaponCategory: CollectionConfig = {
  slug: 'weapon-category',
  admin: {
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'subCategories',
      type: 'join',
      collection: 'weapon-sub-category',
      on: 'category',
    },
  ],
}
