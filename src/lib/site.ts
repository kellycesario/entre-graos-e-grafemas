import { localizePath, type Locale } from '@/utils/localePaths/localePaths'

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://arabie-bezri-hermont.vercel.app'
).replace(/\/$/, '')

export const SITE_NAME = 'Entre Grãos e Grafemas'

export const AUTHOR = {
  name: 'Arabie Bezri Hermont',
  sameAs: [
    'https://www.instagram.com/arabiebezrihermont/',
    'https://br.linkedin.com/in/arabie-bezri-hermont-7a52a839',
    'https://www.facebook.com/arabie.hermont/',
    'https://youtube.com/@arabiebezrihermont',
  ],
  knowsAbout: {
    'pt-BR': [
      'Linguística',
      'Aquisição de linguagem',
      'Sintaxe',
      'Fonética',
      'Fonologia',
    ],
    'en-US': [
      'Linguistics',
      'Language acquisition',
      'Syntax',
      'Phonetics',
      'Phonology',
    ],
  } satisfies Record<Locale, string[]>,
}

export const DEFAULT_OG_IMAGE = '/images/thumb.png'

/** '/pesquisas' -> 'https://dominio/pesquisas'; '/' -> 'https://dominio/' */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path === '/' ? '/' : path}`
}

/** URL pública absoluta de uma rota interna (pt-BR) em um idioma. */
export function pageUrl(internalPath: string, locale: Locale): string {
  return absoluteUrl(localizePath(internalPath, locale))
}
