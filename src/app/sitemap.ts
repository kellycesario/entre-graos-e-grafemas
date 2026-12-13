import type { MetadataRoute } from 'next'
import { getAllEntries } from '@/api/contentful'
import { pageUrl } from '@/lib/site'
import type { Locale } from '@/utils/localePaths/localePaths'

export const revalidate = 3600

const STATIC_PATHS = [
  '/',
  '/elinc',
  '/alegria',
  '/pesquisas',
  '/parcerias',
  '/sobre-mim',
  '/contato',
]

const LOCALES: Locale[] = ['pt-BR', 'en-US']

const PROJECT_PATH: Record<string, string> = {
  pesquisas: 'pesquisas',
  research: 'pesquisas',
  elinc: 'elinc',
  alegria: 'alegria',
}

function toDate(value?: string): Date | undefined {
  if (!value) return undefined
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? undefined : date
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: pageUrl(path, locale),
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.8,
      alternates: {
        languages: {
          'pt-BR': pageUrl(path, 'pt-BR'),
          'en-US': pageUrl(path, 'en-US'),
        },
      },
    }))
  )

  // Artigos: um registro por idioma em que o artigo existe no Contentful.
  const articleEntries: MetadataRoute.Sitemap = []
  const seen = new Set<string>()

  for (const locale of LOCALES) {
    const articles = await getAllEntries('blogPost', 100, false, true, locale)

    for (const article of articles) {
      const project = PROJECT_PATH[article?.project ?? '']
      if (!project || !article?.slug) continue

      const url = pageUrl(`/${project}/${article.slug}`, locale)
      if (seen.has(url)) continue
      seen.add(url)

      articleEntries.push({
        url,
        lastModified: toDate(article.sys?.publishedAt) ?? toDate(article.date),
        changeFrequency: 'monthly',
        priority: 0.7,
      })
    }
  }

  return [...staticEntries, ...articleEntries]
}
