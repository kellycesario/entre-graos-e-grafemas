export type Locale = 'pt-BR' | 'en-US'

export const EN_PREFIX = '/en'

// Rotas internas (pt-BR) -> slug em inglês
export const PT_TO_EN_SLUGS: Record<string, string> = {
  pesquisas: 'research',
  parcerias: 'partnerships',
  'sobre-mim': 'about-me',
  contato: 'contact-me',
}

const EN_TO_PT_SLUGS: Record<string, string> = Object.fromEntries(
  Object.entries(PT_TO_EN_SLUGS).map(([pt, en]) => [en, pt])
)

export function isEnglishPath(pathname: string): boolean {
  return pathname === EN_PREFIX || pathname.startsWith(`${EN_PREFIX}/`)
}

/** Slugs que só existem em inglês (rota antiga sem prefixo /en). */
export function isLegacyEnglishSlug(pathname: string): boolean {
  const first = pathname.split('/').filter(Boolean)[0]
  return Boolean(first && EN_TO_PT_SLUGS[first])
}

/** '/en/research/foo' | '/research/foo' | '/pesquisas/foo' -> '/pesquisas/foo' */
export function toInternalPath(pathname: string): string {
  const withoutPrefix = isEnglishPath(pathname)
    ? pathname.slice(EN_PREFIX.length) || '/'
    : pathname
  const [first, ...rest] = withoutPrefix.split('/').filter(Boolean)
  if (!first) return '/'
  return '/' + [EN_TO_PT_SLUGS[first] ?? first, ...rest].join('/')
}

/** '/pesquisas/foo' + 'en-US' -> '/en/research/foo'; pt-BR permanece igual. */
export function localizePath(
  internalPath: string,
  locale: Locale = 'pt-BR'
): string {
  if (locale === 'pt-BR') return internalPath
  const [first, ...rest] = internalPath.split('/').filter(Boolean)
  if (!first) return EN_PREFIX
  return EN_PREFIX + '/' + [PT_TO_EN_SLUGS[first] ?? first, ...rest].join('/')
}

/** Caminho equivalente da página atual no outro idioma. */
export function getAlternatePath(pathname: string, target: Locale): string {
  return localizePath(toInternalPath(pathname), target)
}
