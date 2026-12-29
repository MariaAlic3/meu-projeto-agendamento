import type { Agendamento } from '../types/agendamento'
import BotaoEmailConfirmacao from './BotaoEmailConfirmacao'

interface ListaAgendamentosProps {
  agendamentos: Agendamento[]
}

function ListaAgendamentos({ agendamentos }: ListaAgendamentosProps) {
  if (agendamentos.length === 0) {
    return <p className="vazio">Nenhum agendamento para hoje.</p>
  }

  return (
    <ul>
      {agendamentos.map((agendamento) => (
        <li key={agendamento.id}>
          <span className="hora">{agendamento.hora}</span>
          <div className="quem">
            <strong>{agendamento.cliente}</strong>
            <span>{agendamento.servico}</span>
          </div>
          <BotaoEmailConfirmacao agendamento={agendamento} />
        </li>
      ))}
    </ul>
  )
}

export default ListaAgendamentos
