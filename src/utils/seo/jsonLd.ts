import { AUTHOR, SITE_NAME, SITE_URL, absoluteUrl, pageUrl } from '@/lib/site'
import type { Locale } from '@/utils/localePaths/localePaths'

const CONTEXT = 'https://schema.org'
const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`

/** Pessoa + site, presentes em todas as páginas. */
export function siteJsonLd(locale: Locale, description: string) {
  return {
    '@context': CONTEXT,
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: AUTHOR.name,
        url: pageUrl('/sobre-mim', locale),
        sameAs: AUTHOR.sameAs,
        knowsAbout: AUTHOR.knowsAbout[locale],
        jobTitle:
          locale === 'pt-BR'
            ? 'Professora de Letras e Pedagogia'
            : 'Professor of Language Arts and Pedagogy',
        affiliation: {
          '@type': 'CollegeOrUniversity',
          name: 'Pontifícia Universidade Católica de Minas Gerais',
          alternateName: 'PUC Minas',
          url: 'https://www.pucminas.br/',
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: SITE_NAME,
        url: pageUrl('/', locale),
        description,
        inLanguage: locale,
        publisher: { '@id': PERSON_ID },
      },
    ],
  }
}

interface ArticleJsonLdParams {
  title: string
  description?: string
  path: string
  locale: Locale
  image?: string
  author?: string
  datePublished?: string
  dateModified?: string
  keywords?: string[]
}

export function articleJsonLd({
  title,
  description,
  path,
  locale,
  image,
  author,
  datePublished,
  dateModified,
  keywords,
}: ArticleJsonLdParams) {
  const url = pageUrl(path, locale)
  const authorIsOwner = !author || author === AUTHOR.name

  return {
    '@context': CONTEXT,
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: title.slice(0, 110),
    description,
    inLanguage: locale,
    image: image ? [image] : undefined,
    datePublished,
    dateModified: dateModified ?? datePublished,
    keywords: keywords?.length ? keywords.join(', ') : undefined,
    author: authorIsOwner
      ? { '@id': PERSON_ID, '@type': 'Person', name: AUTHOR.name }
      : { '@type': 'Person', name: author },
    publisher: { '@id': PERSON_ID },
    isPartOf: { '@id': WEBSITE_ID },
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': CONTEXT,
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}
