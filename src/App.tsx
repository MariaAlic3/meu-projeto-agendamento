import { useState } from 'react'
import FormularioAgendamento from './components/FormularioAgendamento'
import ListaAgendamentos from './components/ListaAgendamentos'
import dadosIniciais from './data/agendamentos.json'
import type { Agendamento } from './types/agendamento'
import { agendar } from './utils/agendar'
import { carregarAgenda, salvarAgenda } from './utils/armazenamento'
import { diaDaSemana, formatarData, hojeIso } from './utils/datas'

const aparelho = () => window.localStorage

function App() {
  const [carregada] = useState(() => carregarAgenda(aparelho, dadosIniciais))
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>(carregada.agendamentos)
  const [naoSalvou, setNaoSalvou] = useState(false)
  const hoje = hojeIso()
  const agendamentosDoDia = agendamentos.filter((a) => a.data === hoje)

  function atualizar(lista: Agendamento[]) {
    setAgendamentos(lista)
    setNaoSalvou(!salvarAgenda(aparelho, lista))
  }

  /** Devolve a mensagem de erro quando o horário é recusado. */
  function adicionar(novo: Omit<Agendamento, 'id'>): string | undefined {
    const proximoId = Math.max(0, ...agendamentos.map((a) => a.id)) + 1
    const resultado = agendar(agendamentos, { id: proximoId, ...novo })
    if (resultado.ok) atualizar(resultado.agendamentos)
    return resultado.erro
  }

  return (
    <main>
      <h1>Agenda do Salão</h1>
      {carregada.falhou && (
        <p className="erro alerta" role="alert">
          Não foi possível abrir a agenda salva neste aparelho. Confira os horários antes de marcar.
        </p>
      )}
      {naoSalvou && (
        <p className="erro alerta" role="alert">
          Não foi possível salvar. Anote este horário: ele some se a página for fechada.
        </p>
      )}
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
