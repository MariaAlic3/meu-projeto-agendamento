import { describe, expect, it } from 'vitest'
import type { Agendamento } from '../types/agendamento'
import { remarcar } from './agendar'

const ana: Agendamento = {
  id: 1,
  cliente: 'Ana Souza',
  email: 'ana.souza@exemplo.com',
  servico: 'Corte',
  data: '2026-12-10',
  hora: '14:00',
}
const bia: Agendamento = { ...ana, id: 2, cliente: 'Beatriz Lima', hora: '16:00' }

describe('Remarcar um agendamento', () => {
  it('não conflita com o próprio horário e mantém a posição na lista', () => {
    const resultado = remarcar([ana, bia], { ...ana, hora: '14:30' })
    expect(resultado.ok).toBe(true)
    expect(resultado.agendamentos).toEqual([{ ...ana, hora: '14:30' }, bia])
  })

  it('recusa o horário de outra cliente e não altera a lista', () => {
    const resultado = remarcar([ana, bia], { ...ana, hora: '15:30' })
    expect(resultado.ok).toBe(false)
    expect(resultado.agendamentos).toEqual([ana, bia])
  })
})
