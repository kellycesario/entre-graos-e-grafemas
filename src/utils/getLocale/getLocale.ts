/**
 * O idioma vem da URL (prefixo /en, definido no middleware via x-locale).
 * Sem o header, cai em pt-BR, que é o idioma padrão e o que os crawlers veem.
 */
export function getLocale(headers: Headers): string {
  return headers.get('x-locale') === 'en-US' ? 'en-US' : 'pt-BR'
}
