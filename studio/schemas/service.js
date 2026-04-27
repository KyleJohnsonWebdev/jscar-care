import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } }),
    defineField({ name: 'description', title: 'Short Description (for preview grid)', type: 'text', rows: 2 }),
    defineField({ name: 'heroIllustration', title: 'Hero Illustration', type: 'reference', to: [{ type: 'illustration' }] }),
    defineField({ name: 'sections', title: 'Page Content', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'primaryKeyword', title: 'Primary SEO Keyword', type: 'string' }),
    defineField({ name: 'metaTitle', title: 'Meta Title', type: 'string' }),
    defineField({ name: 'metaDescription', title: 'Meta Description', type: 'text', rows: 3 }),
    defineField({
      name: 'relatedServices',
      title: 'Related Services',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'service' }] }],
    }),
  ],
})
