import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'zineIssue',
  title: 'Zine Issue',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'pdfFile', title: 'PDF File', type: 'file', options: { accept: '.pdf' } }),
    defineField({ name: 'coverIllustration', title: 'Cover Illustration', type: 'reference', to: [{ type: 'illustration' }] }),
    defineField({ name: 'publishedAt', title: 'Published At', type: 'datetime' }),
  ],
})
