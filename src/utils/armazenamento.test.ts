import { describe, expect, it } from 'vitest'
import type { Agendamento } from '../types/agendamento'
import { CHAVE, CHAVE_ILEGIVEL, carregarAgenda, salvarAgenda } from './armazenamento'

const ana: Agendamento = {
  id: 1,
  cliente: 'Ana Souza',
  email: 'ana.souza@exemplo.com',
  servico: 'Corte',
  data: '2026-12-10',
  hora: '14:00',
}

function memoria() {
  const itens = new Map<string, string>()
  return {
    getItem: (chave: string) => itens.get(chave) ?? null,
    setItem: (chave: string, valor: string) => void itens.set(chave, valor),
  }
}

describe('Agenda salva no aparelho', () => {
  it('usa a lista inicial na primeira vez', () => {
    const aparelho = memoria()
    expect(carregarAgenda(() => aparelho, [ana])).toEqual({ agendamentos: [ana], falhou: false })
  })

  it('devolve o que foi salvo, inclusive uma agenda vazia', () => {
    const aparelho = memoria()
    expect(salvarAgenda(() => aparelho, [])).toBe(true)
    expect(carregarAgenda(() => aparelho, [ana]).agendamentos).toEqual([])
  })

  it('guarda uma cópia quando o conteúdo está estragado', () => {
    const aparelho = memoria()
    aparelho.setItem(CHAVE, '{estragado')
    expect(carregarAgenda(() => aparelho, []).falhou).toBe(true)
    expect(aparelho.getItem(CHAVE_ILEGIVEL)).toBe('{estragado')
  })

  it('avisa quando o aparelho não permite salvar', () => {
    const bloqueado = () => {
      throw new Error('bloqueado')
    }
    expect(salvarAgenda(bloqueado, [ana])).toBe(false)
  })
})
