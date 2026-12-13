import { describe, expect, it } from 'vitest'
import { publicHead, SHARE_IMAGE_URL } from '@/seo/public-meta'

describe('publicHead · pré-visualização de partilha', () => {
  it('declara a imagem de partilha e o card grande no Twitter', () => {
    const meta = publicHead('landing').meta as Array<Record<string, string>>
    const find = (key: string) => meta.find((m) => m.property === key || m.name === key)?.content
    expect(find('og:image')).toBe(SHARE_IMAGE_URL)
    expect(find('og:image:width')).toBe('1200')
    expect(find('og:image:height')).toBe('630')
    expect(find('twitter:card')).toBe('summary_large_image')
    expect(find('twitter:image')).toBe(SHARE_IMAGE_URL)
  })
})
