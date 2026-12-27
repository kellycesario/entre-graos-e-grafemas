import { describe, expect, it } from 'vitest'
import { getLocale } from './getLocale'

describe('getLocale', () => {
  it('usa português como padrão sem um idioma suportado', () => {
    expect(getLocale(new Headers())).toBe('pt-BR')
    expect(getLocale(new Headers({ 'accept-language': 'fr-FR,fr;q=0.9' }))).toBe(
      'pt-BR'
    )
  })

  it('detecta inglês e português pelo Accept-Language', () => {
    expect(
      getLocale(new Headers({ 'accept-language': 'en-US,en;q=0.9' }))
    ).toBe('en-US')
    expect(
      getLocale(new Headers({ 'accept-language': 'pt-BR,pt;q=0.9,en;q=0.8' }))
    ).toBe('pt-BR')
  })

  it('escolhe o idioma suportado com maior preferência', () => {
    expect(
      getLocale(new Headers({ 'accept-language': 'en;q=0.7,pt;q=0.9' }))
    ).toBe('pt-BR')
    expect(
      getLocale(new Headers({ 'accept-language': 'en;q=0.9,pt;q=0.8' }))
    ).toBe('en-US')
  })

  it('ignora preferências com qualidade zero e aceita o locale interno', () => {
    expect(
      getLocale(new Headers({ 'accept-language': 'en;q=0,pt;q=0.8' }))
    ).toBe('pt-BR')
    expect(getLocale(new Headers({ 'x-locale': 'en-US' }))).toBe('en-US')
  })
})
