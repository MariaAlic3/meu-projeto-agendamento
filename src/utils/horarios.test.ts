import { describe, expect, it } from 'vitest'
import { calcularTermino, duracaoDe, formatarDuracao } from './horarios'

describe('Duração do atendimento', () => {
  it('calcula o término', () => {
    expect(calcularTermino('09:30', 90)).toBe('11:00')
  })

  it('não deixa o atendimento passar da meia-noite', () => {
    expect(calcularTermino('23:00', 60)).toBeUndefined()
  })

  it('considera 1 hora quando não há término', () => {
    expect(duracaoDe('09:00')).toBe(60)
    expect(duracaoDe('09:00', '11:00')).toBe(120)
  })

  it('escreve a duração em português', () => {
    expect([45, 60, 90].map(formatarDuracao)).toEqual(['45 min', '1h', '1h30'])
  })
})
