import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({ name: 'siteName', title: 'Site Name', type: 'string', initialValue: 'JSCar Care' }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'string' }),
    defineField({ name: 'practitionerName', title: 'Practitioner Name', type: 'string', initialValue: 'Jonathan Scarboro' }),
    defineField({ name: 'practitionerTitle', title: 'Title', type: 'string', initialValue: 'Licensed Professional Counselor' }),
    defineField({ name: 'licenseNumber', title: 'License Number', type: 'string' }),
    defineField({
      name: 'credentials',
      title: 'Credentials (for credentials bar)',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({ name: 'email', title: 'Email', type: 'string', initialValue: 'hi@jscar.care' }),
    defineField({ name: 'psychologyTodayUrl', title: 'Psychology Today URL', type: 'url' }),
    defineField({ name: 'consultationWidgetUrl', title: 'Consultation Widget URL', type: 'url', initialValue: 'https://jscar.clientsecure.me/contact-widget' }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'object',
      fields: [
        defineField({ name: 'inPerson', title: 'In-Person', type: 'string', initialValue: 'In-person in North Portland' }),
        defineField({ name: 'online', title: 'Online', type: 'string', initialValue: 'Online throughout Oregon' }),
      ],
    }),
    defineField({
      name: 'seoDefaults',
      title: 'SEO Defaults',
      type: 'object',
      fields: [
        defineField({ name: 'titleSuffix', title: 'Title Suffix', type: 'string', initialValue: '| JSCar Care' }),
        defineField({ name: 'defaultDescription', title: 'Default Description', type: 'text', rows: 3 }),
        defineField({ name: 'defaultOgImage', title: 'Default OG Image', type: 'image' }),
      ],
    }),
  ],
})
