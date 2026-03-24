import { CollectionConfig } from 'payload'

export const UserUnits: CollectionConfig = {
  slug: 'user-units',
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
      name: 'user',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },
    {
      name: 'weapon',
      type: 'relationship',
      relationTo: 'weapon',
    },
  ],
}
