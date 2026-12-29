import { describe, expect, it } from 'vitest'
import { validarData } from './validarData'

describe('Datas passadas', () => {
  it('recusa marcar em um dia que já passou', () => {
    expect(validarData('2026-12-28', '2026-12-29')).toMatch(/já passou/)
  })

  it('aceita hoje e dias futuros', () => {
    expect(validarData('2026-12-29', '2026-12-29')).toBeUndefined()
    expect(validarData('2027-01-02', '2026-12-29')).toBeUndefined()
  })

  it('permite corrigir um agendamento antigo sem mudar a data', () => {
    expect(validarData('2026-12-28', '2026-12-29', '2026-12-28')).toBeUndefined()
    expect(validarData('2026-12-27', '2026-12-29', '2026-12-28')).toMatch(/já passou/)
  })
})
