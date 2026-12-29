import type { Agendamento } from '../types/agendamento'

/** Onde a agenda fica salva no navegador do aparelho. */
export const CHAVE = 'agenda-do-salao:agendamentos'
/** Cópia do conteúdo que não pôde ser lido, para não perdê-lo. */
export const CHAVE_ILEGIVEL = `${CHAVE}:ilegivel`

type Armazenamento = Pick<Storage, 'getItem' | 'setItem'>

export interface AgendaCarregada {
  agendamentos: Agendamento[]
  /** true quando havia algo salvo (ou o aparelho bloqueou) e não deu para ler */
  falhou: boolean
}

function ehAgendamento(valor: unknown): valor is Agendamento {
  if (typeof valor !== 'object' || valor === null) return false
  const a = valor as Record<string, unknown>
  return (
    typeof a.id === 'number' &&
    ['cliente', 'email', 'servico', 'data', 'hora'].every((campo) => typeof a[campo] === 'string') &&
    (a.horaFim === undefined || typeof a.horaFim === 'string')
  )
}

/** Lê a agenda salva; na primeira vez, usa a lista inicial. */
export function carregarAgenda(
  obter: () => Armazenamento,
  inicial: Agendamento[],
): AgendaCarregada {
  try {
    const armazenamento = obter()
    const texto = armazenamento.getItem(CHAVE)
    if (texto === null) return { agendamentos: inicial, falhou: false }
    try {
      const dados: unknown = JSON.parse(texto)
      if (Array.isArray(dados) && dados.every(ehAgendamento)) {
        return { agendamentos: dados, falhou: false }
      }
    } catch {
      // Conteúdo estragado: tratado abaixo.
    }
    armazenamento.setItem(CHAVE_ILEGIVEL, texto)
    return { agendamentos: inicial, falhou: true }
  } catch {
    return { agendamentos: inicial, falhou: true }
  }
}

/** Salva a agenda. Devolve false se o aparelho não permitir. */
export function salvarAgenda(obter: () => Armazenamento, agendamentos: Agendamento[]): boolean {
  try {
    obter().setItem(CHAVE, JSON.stringify(agendamentos))
    return true
  } catch {
    return false
  }
}
