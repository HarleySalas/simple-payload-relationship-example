import { CollectionConfig } from 'payload'

export const WeaponSubCategory: CollectionConfig = {
  slug: 'weapon-sub-category',
  admin: {
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'weapon-category',
      required: true,
    },
  ],
}
