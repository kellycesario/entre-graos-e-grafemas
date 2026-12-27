import type { Metadata } from 'next'
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl, pageUrl } from '@/lib/site'
import type { Locale } from '@/utils/localePaths/localePaths'

interface BuildMetadataParams {
  title: string
  description: string
  /** Rota interna (pt-BR), ex.: '/pesquisas' ou '/pesquisas/meu-artigo' */
  path: string
  locale: Locale
  type?: 'website' | 'article'
  image?: string
  /** Gera hreflang pt-BR/en-US/x-default. Desligue se a página existir em um só idioma. */
  hreflang?: boolean
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
  keywords?: string[]
}

export function buildMetadata({
  title,
  description,
  path,
  locale,
  type = 'website',
  image = DEFAULT_OG_IMAGE,
  hreflang = true,
  publishedTime,
  modifiedTime,
  authors,
  keywords,
}: BuildMetadataParams): Metadata {
  const canonical = pageUrl(path, locale)
  const imageUrl = image.startsWith('http') ? image : absoluteUrl(image)
  const otherLocale: Locale = locale === 'pt-BR' ? 'en-US' : 'pt-BR'
  const portugueseUrl = pageUrl(path, 'pt-BR')
  const englishUrl = pageUrl(path, 'en-US')
  const hasDistinctLocaleUrls = portugueseUrl !== englishUrl
  const includeLanguageAlternates = hreflang && hasDistinctLocaleUrls

  return {
    title,
    description,
    keywords,
    authors: authors?.map((name) => ({ name })),
    alternates: {
      canonical,
      ...(includeLanguageAlternates && {
        languages: {
          'pt-BR': portugueseUrl,
          'en-US': englishUrl,
          'x-default': portugueseUrl,
        },
      }),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: locale.replace('-', '_'),
      alternateLocale: includeLanguageAlternates
        ? [otherLocale.replace('-', '_')]
        : undefined,
      images: [{ url: imageUrl, alt: title }],
      ...(type === 'article'
        ? { type: 'article', publishedTime, modifiedTime, authors }
        : { type: 'website' }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  }
}
