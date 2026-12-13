import { cache } from 'react'
import type { Metadata } from 'next'
import { getArticle } from '@/api/contentful'
import { articleJsonLd, breadcrumbJsonLd } from '@/utils/seo/jsonLd'
import { buildMetadata } from '@/utils/seo/buildMetadata'
import { localizePath, type Locale } from '@/utils/localePaths/localePaths'

export type ArticleProject = 'pesquisas' | 'elinc' | 'alegria'

const PROJECT_LABEL: Record<ArticleProject, Record<Locale, string>> = {
  pesquisas: { 'pt-BR': 'Pesquisas', 'en-US': 'Research' },
  elinc: { 'pt-BR': 'eLinC', 'en-US': 'eLinC' },
  alegria: { 'pt-BR': 'Alegria', 'en-US': 'Alegria' },
}

/** Evita buscar o mesmo artigo duas vezes (metadata + página) na mesma requisição. */
export const getArticleCached = cache(async (slug: string, locale: Locale) =>
  getArticle('blogPost', slug, 1, false, locale)
)

function keywordsOf(tag: unknown): string[] | undefined {
  if (Array.isArray(tag)) return tag.filter(Boolean)
  if (typeof tag === 'string' && tag) return [tag]
  return undefined
}

export async function buildArticleMetadata(
  project: ArticleProject,
  slug: string,
  locale: Locale
): Promise<Metadata> {
  const article = await getArticleCached(slug, locale)
  const label = PROJECT_LABEL[project][locale]
  const title = article?.title ? `${article.title} | ${label}` : label
  const description = (article?.description ?? article?.title ?? '').substring(
    0,
    160
  )

  return buildMetadata({
    title,
    description,
    path: `/${project}/${slug}`,
    locale,
    type: 'article',
    image: article?.image?.url,
    // O mesmo artigo pode não existir nos dois idiomas: só canonical, sem hreflang.
    hreflang: false,
    publishedTime: article?.date,
    modifiedTime: article?.sys?.publishedAt ?? article?.date,
    authors: article?.author ? [article.author] : undefined,
    keywords: keywordsOf(article?.tag),
  })
}

export function articleStructuredData(
  project: ArticleProject,
  slug: string,
  locale: Locale,
  article: Record<string, any>
) {
  const path = `/${project}/${slug}`
  const label = PROJECT_LABEL[project][locale]

  return [
    articleJsonLd({
      title: article.title,
      description: article.description,
      path,
      locale,
      image: article.image?.url,
      author: article.author,
      datePublished: article.date,
      dateModified: article.sys?.publishedAt,
      keywords: keywordsOf(article.tag),
    }),
    breadcrumbJsonLd([
      {
        name: locale === 'pt-BR' ? 'Início' : 'Home',
        path: localizePath('/', locale),
      },
      { name: label, path: localizePath(`/${project}`, locale) },
      { name: article.title, path: localizePath(path, locale) },
    ]),
  ]
}
