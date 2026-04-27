import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } }),
    defineField({ name: 'content', title: 'Content', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'heroIllustration', title: 'Hero Illustration', type: 'reference', to: [{ type: 'illustration' }] }),
    defineField({ name: 'metaTitle', title: 'Meta Title', type: 'string', description: '55-60 characters' }),
    defineField({ name: 'metaDescription', title: 'Meta Description', type: 'text', rows: 3, description: '150-160 characters' }),
    defineField({ name: 'ogImage', title: 'OG Image', type: 'image' }),
  ],
})
