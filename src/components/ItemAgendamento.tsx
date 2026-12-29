import { useState } from 'react'
import type { Agendamento } from '../types/agendamento'
import { calcularTermino } from '../utils/horarios'
import BotaoEmailConfirmacao from './BotaoEmailConfirmacao'

interface ItemAgendamentoProps {
  agendamento: Agendamento
  onEditar: (agendamento: Agendamento) => void
  onCancelar: (id: number) => void
}

function ItemAgendamento({ agendamento, onEditar, onCancelar }: ItemAgendamentoProps) {
  const [confirmando, setConfirmando] = useState(false)

  return (
    <li>
      <span className="hora">{agendamento.hora}</span>
      <div className="quem">
        <strong>{agendamento.cliente}</strong>
        <span>
          {agendamento.servico}, até{' '}
          {agendamento.horaFim ?? calcularTermino(agendamento.hora, 60) ?? '24:00'}
        </span>
      </div>
      {agendamento.email && <BotaoEmailConfirmacao agendamento={agendamento} />}
      {confirmando ? (
        <div className="acoes">
          <p role="alert">
            Cancelar o horário de {agendamento.cliente} às {agendamento.hora}?
          </p>
          <button type="button" className="secundario perigo" onClick={() => onCancelar(agendamento.id)}>
            Sim, cancelar
          </button>
          <button type="button" className="secundario" onClick={() => setConfirmando(false)}>
            Não, manter
          </button>
        </div>
      ) : (
        <div className="acoes">
          <button type="button" className="secundario" onClick={() => onEditar(agendamento)}>
            Remarcar ou editar
          </button>
          <button type="button" className="secundario perigo" onClick={() => setConfirmando(true)}>
            Cancelar horário
          </button>
        </div>
      )}
    </li>
  )
}

export default ItemAgendamento
