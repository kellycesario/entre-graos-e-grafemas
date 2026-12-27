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

interface SitemapEntry {
  url: string
  lastModified?: Date
  changeFrequency: 'monthly'
  priority: number
}

function toDate(value?: string): Date | undefined {
  if (!value) return undefined
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? undefined : date
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function serializeEntry(entry: SitemapEntry): string {
  const lastModified = entry.lastModified
    ? `\n    <lastmod>${entry.lastModified.toISOString()}</lastmod>`
    : ''

  return `  <url>
    <loc>${escapeXml(entry.url)}</loc>${lastModified}
    <changefreq>${entry.changeFrequency}</changefreq>
    <priority>${entry.priority.toFixed(1)}</priority>
  </url>`
}

export async function GET(): Promise<Response> {
  const entries: SitemapEntry[] = STATIC_PATHS.map((path) => ({
    url: pageUrl(path, 'pt-BR'),
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : 0.8,
  }))
  const seenUrls = new Set(entries.map((entry) => entry.url))

  for (const locale of LOCALES) {
    const articles = await getAllEntries('blogPost', 100, false, true, locale)

    for (const article of articles) {
      const project = PROJECT_PATH[article?.project ?? '']
      if (!project || !article?.slug) continue

      const url = pageUrl(`/${project}/${article.slug}`, locale)
      if (seenUrls.has(url)) continue
      seenUrls.add(url)

      entries.push({
        url,
        lastModified: toDate(article.sys?.publishedAt) ?? toDate(article.date),
        changeFrequency: 'monthly',
        priority: 0.7,
      })
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(serializeEntry).join('\n')}
</urlset>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  })
}
