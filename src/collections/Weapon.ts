import { Weapon as WeaponType } from '@/payload-types'
import { CollectionConfig } from 'payload'
import { extractID } from 'payload/shared'

export const Weapon: CollectionConfig = {
  slug: 'weapon',
  admin: {
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'category',
          type: 'relationship',
          relationTo: 'weapon-category',
          admin: {
            width: '50%',
          },
        },
        {
          name: 'subCategory',
          type: 'relationship',
          relationTo: 'weapon-sub-category',
          filterOptions: ({ siblingData }) => {
            const data = siblingData as unknown as WeaponType
            if (!data?.category) return false
            return {
              category: {
                equals: extractID(data?.category),
              },
            }
          },
          admin: {
            width: '50%',
          },
        },
      ],
    },
  ],
}
