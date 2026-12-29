import { useState } from 'react'
import FormularioAgendamento from './components/FormularioAgendamento'
import ListaAgendamentos from './components/ListaAgendamentos'
import dadosIniciais from './data/agendamentos.json'
import type { Agendamento } from './types/agendamento'
import { agendar } from './utils/agendar'
import { diaDaSemana, formatarData, hojeIso } from './utils/datas'

function App() {
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>(dadosIniciais)
  const hoje = hojeIso()
  const agendamentosDoDia = agendamentos.filter((a) => a.data === hoje)

  /** Devolve a mensagem de erro quando o horário é recusado. */
  function adicionar(novo: Omit<Agendamento, 'id'>): string | undefined {
    const proximoId = Math.max(0, ...agendamentos.map((a) => a.id)) + 1
    const resultado = agendar(agendamentos, { id: proximoId, ...novo })
    setAgendamentos(resultado.agendamentos)
    return resultado.erro
  }

  return (
    <main>
      <h1>Agenda do Salão</h1>
      <section>
        <h2>Agendamentos de hoje ({formatarData(hoje)})</h2>
        <p className="dia">{diaDaSemana(hoje)}</p>
        <p className="aviso">
          <strong>Área reservada do salão</strong>
          Informações privadas das clientes, para uso exclusivo da cabeleireira.
        </p>
        <ListaAgendamentos agendamentos={agendamentosDoDia} />
      </section>
      <section>
        <h2>Novo agendamento</h2>
        <FormularioAgendamento dataInicial={hoje} onAdicionar={adicionar} />
      </section>
    </main>
  )
}

export default App
