import type { Locale } from '@/utils/localePaths/localePaths'

/**
 * Usa o idioma suportado de maior preferência enviado pelo navegador.
 * Português é o padrão quando o navegador não anuncia inglês ou português.
 */
export function getLocale(headers: Headers): Locale {
  const resolvedLocale = headers.get('x-locale')
  if (resolvedLocale === 'en-US' || resolvedLocale === 'pt-BR') {
    return resolvedLocale
  }

  const acceptedLanguages = headers.get('accept-language')

  if (!acceptedLanguages) return 'pt-BR'

  const preferences = acceptedLanguages
    .split(',')
    .map((preference, index) => {
      const [language, ...parameters] = preference.trim().split(';')
      const qualityParameter = parameters.find((parameter) =>
        parameter.trim().startsWith('q=')
      )
      const quality = qualityParameter
        ? Number(qualityParameter.trim().slice(2))
        : 1
      const normalizedLanguage = language.toLowerCase()
      const locale = normalizedLanguage.startsWith('en')
        ? 'en-US'
        : normalizedLanguage.startsWith('pt')
          ? 'pt-BR'
          : undefined

      return { locale, quality, index }
    })
    .filter(
      (preference): preference is typeof preference & { locale: Locale } =>
        preference.locale !== undefined &&
        Number.isFinite(preference.quality) &&
        preference.quality > 0
    )
    .sort(
      (first, second) =>
        second.quality - first.quality || first.index - second.index
    )

  return preferences[0]?.locale ?? 'pt-BR'
}
