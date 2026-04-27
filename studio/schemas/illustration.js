import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'illustration',
  title: 'Illustration',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'file', title: 'Image File', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'altText', title: 'Alt Text', type: 'text', rows: 2, description: 'Descriptive alt text for screen readers. Jonathan to approve.' }),
    defineField({ name: 'usageNotes', title: 'Usage Notes', type: 'text', rows: 3 }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Hero', value: 'hero' },
          { title: 'Section', value: 'section' },
          { title: 'Inline', value: 'inline' },
          { title: 'Decorative', value: 'decorative' },
        ],
      },
    }),
    defineField({
      name: 'associatedPage',
      title: 'Associated Page',
      type: 'reference',
      to: [{ type: 'page' }, { type: 'service' }],
      description: 'Optional — which page this drawing is primarily for.',
    }),
  ],
  preview: {
    select: { title: 'title', media: 'file' },
  },
})
