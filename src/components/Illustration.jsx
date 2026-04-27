import { urlFor } from '../lib/sanity'

const placementStyles = {
  hero: {
    width: '100%',
    maxWidth: '600px',
    minWidth: '400px',
  },
  section: {
    width: '100%',
    maxWidth: '400px',
    minWidth: '300px',
  },
  inline: {
    width: '100%',
    maxWidth: '200px',
    minWidth: '150px',
  },
  'full-bleed': {
    width: '100%',
    maxWidth: '800px',
  },
}

export default function Illustration({ src, sanityImage, alt, placement = 'section', width, className = '' }) {
  if (!alt) {
    console.warn('Illustration component requires alt text. See design/rules/illustration.md.')
  }

  const imgSrc = sanityImage
    ? urlFor(sanityImage).width(width || 800).format('webp').url()
    : src

  const pngFallback = sanityImage
    ? urlFor(sanityImage).width(width || 800).format('png').url()
    : src

  const style = {
    ...placementStyles[placement],
    padding: 'var(--space-5)',
    ...(width ? { maxWidth: `${width}px` } : {}),
  }

  return (
    <figure className={className} style={style}>
      {sanityImage ? (
        <picture>
          <source srcSet={imgSrc} type="image/webp" />
          <img
            src={pngFallback}
            alt={alt || ''}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            loading={placement === 'hero' ? 'eager' : 'lazy'}
          />
        </picture>
      ) : (
        <img
          src={src}
          alt={alt || ''}
          style={{ width: '100%', height: 'auto', display: 'block' }}
          loading={placement === 'hero' ? 'eager' : 'lazy'}
        />
      )}
    </figure>
  )
}
