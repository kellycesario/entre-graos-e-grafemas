import { describe, expect, it } from 'vitest'
import {
  getAlternatePath,
  isLegacyEnglishSlug,
  localizePath,
  toInternalPath,
} from './localePaths'

describe('localePaths', () => {
  it('converte caminhos públicos em caminhos internos', () => {
    expect(toInternalPath('/en')).toBe('/')
    expect(toInternalPath('/en/research')).toBe('/pesquisas')
    expect(toInternalPath('/en/research/meu-artigo')).toBe(
      '/pesquisas/meu-artigo'
    )
    expect(toInternalPath('/en/elinc/x')).toBe('/elinc/x')
    expect(toInternalPath('/pesquisas')).toBe('/pesquisas')
  })

  it('localiza caminhos internos', () => {
    expect(localizePath('/', 'en-US')).toBe('/')
    expect(localizePath('/sobre-mim', 'en-US')).toBe('/sobre-mim')
    expect(localizePath('/pesquisas/a', 'en-US')).toBe('/pesquisas/a')
    expect(localizePath('/pesquisas/a', 'pt-BR')).toBe('/pesquisas/a')
    expect(localizePath('/research/a', 'en-US')).toBe('/pesquisas/a')
    expect(localizePath('/contato')).toBe('/contato')
  })

  it('mantém caminhos canônicos ao trocar o idioma', () => {
    expect(getAlternatePath('/en/research', 'pt-BR')).toBe('/pesquisas')
    expect(getAlternatePath('/pesquisas', 'en-US')).toBe('/pesquisas')
    expect(getAlternatePath('/en', 'pt-BR')).toBe('/')
    expect(getAlternatePath('/', 'en-US')).toBe('/')
  })

  it('identifica slugs antigos em inglês sem prefixo', () => {
    expect(isLegacyEnglishSlug('/research')).toBe(true)
    expect(isLegacyEnglishSlug('/about-me')).toBe(true)
    expect(isLegacyEnglishSlug('/pesquisas')).toBe(false)
    expect(isLegacyEnglishSlug('/elinc')).toBe(false)
  })
})
