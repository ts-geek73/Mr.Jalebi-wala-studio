import { defineField, defineType, ImageRule } from 'sanity'

export const menuItem = defineType({
  name: 'menuItem',
  title: 'Menu Item',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'description', type: 'text', rows: 2}),
    defineField({name: 'price', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'isPopular', type: 'boolean', initialValue: false}),
    defineField({
      name: 'isSignatureItem',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'image',
      type: 'image',
      options: {hotspot: true},
      hidden: ({parent}) => !(parent as {isSignatureItem?: boolean})?.isSignatureItem,
      validation: (Rule: ImageRule) =>
        Rule.custom((value, context) => {
          const isSignature = (context?.parent as {isSignatureItem?: boolean})?.isSignatureItem

          if (isSignature && !value) {
            return 'An image is required for Signature Delight items.'
          }

          return true
        }),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'price',
      media: 'image',
      popular: 'isPopular',
    },
    prepare({title, subtitle, media, popular}) {
      return {
        title: title ?? 'Untitled item',
        subtitle: [subtitle, popular ? '⭐ Popular' : null].filter(Boolean).join('  ·  '),
        media: media,
      }
    },
  },
  initialValue: {
    isSignatureItem: false,
    isPopular: false,
  },
})
