import { defineField, defineType } from 'sanity'

export const menuCategory = defineType({
  name: 'menuCategory',
  title: 'Menu',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'description', type: 'text'}),
    defineField({
      name: 'image',
      type: 'image',
      options: {hotspot: true},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'items',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{type: 'menuItem'}],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      items: 'items',
      media: 'image',
    },
    prepare({title, items, media}) {
      const count = Array.isArray(items) ? items.length : 0
      return {
        title,
        subtitle: `${count} item${count !== 1 ? 's' : ''}`,
        media,
      }
    },
  },
})
