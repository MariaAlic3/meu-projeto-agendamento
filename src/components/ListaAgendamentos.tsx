import type { Agendamento } from '../types/agendamento'
import ItemAgendamento from './ItemAgendamento'

interface ListaAgendamentosProps {
  agendamentos: Agendamento[]
  onEditar: (agendamento: Agendamento) => void
  onCancelar: (id: number) => void
}

function ListaAgendamentos({ agendamentos, onEditar, onCancelar }: ListaAgendamentosProps) {
  if (agendamentos.length === 0) {
    return <p className="vazio">Nenhum agendamento neste dia.</p>
  }

  return (
    <ul>
      {agendamentos.map((agendamento) => (
        <ItemAgendamento
          key={agendamento.id}
          agendamento={agendamento}
          onEditar={onEditar}
          onCancelar={onCancelar}
        />
      ))}
    </ul>
  )
}

export default ListaAgendamentos
