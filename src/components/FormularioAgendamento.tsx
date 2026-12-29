import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Agendamento } from '../types/agendamento'
import { DURACOES, calcularTermino, duracaoDe, formatarDuracao } from '../utils/horarios'

interface FormularioAgendamentoProps {
  dataInicial: string
  /** Preenchido quando ela está editando um horário já marcado */
  agendamento?: Agendamento
  onSalvar: (dados: Omit<Agendamento, 'id'>) => string | undefined
  onDesistir: () => void
}

function FormularioAgendamento({
  dataInicial,
  agendamento,
  onSalvar,
  onDesistir,
}: FormularioAgendamentoProps) {
  const [cliente, setCliente] = useState(agendamento?.cliente ?? '')
  const [email, setEmail] = useState(agendamento?.email ?? '')
  const [servico, setServico] = useState(agendamento?.servico ?? '')
  const [data, setData] = useState(agendamento?.data ?? dataInicial)
  const [hora, setHora] = useState(agendamento?.hora ?? '')
  const [duracao, setDuracao] = useState(duracaoDe(agendamento?.hora, agendamento?.horaFim))
  // Mantém na lista uma duração salva que não esteja entre as opções.
  const duracoes = DURACOES.includes(duracao) ? DURACOES : [...DURACOES, duracao]
  const [erro, setErro] = useState<string>()

  function handleSubmit(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const horaFim = calcularTermino(hora, duracao)
    if (!horaFim) {
      setErro('O atendimento precisa terminar no mesmo dia. Escolha outra hora ou duração.')
      return
    }
    const recusa = onSalvar({ cliente, email, servico, data, hora, horaFim })
    setErro(recusa)
    // Recusado: mantém o que foi digitado para ela só trocar o horário.
    if (recusa) return
    setCliente('')
    setEmail('')
    setServico('')
    setHora('')
    setDuracao(60)
  }

  return (
    <form onSubmit={handleSubmit}>
      <p>
        <label>
          Cliente <input autoFocus={agendamento !== undefined} value={cliente} onChange={(e) => setCliente(e.target.value)} required />
        </label>
      </p>
      <p>
        <label>
          E-mail (opcional) <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
      </p>
      <p>
        <label>
          Serviço <input value={servico} onChange={(e) => setServico(e.target.value)} required />
        </label>
      </p>
      <p>
        <label>
          Data <input
            type="date"
            // Não oferece dias passados (exceto o do horário que está sendo editado).
            min={agendamento && agendamento.data < dataInicial ? agendamento.data : dataInicial}
            value={data}
            onChange={(e) => setData(e.target.value)} required />
        </label>
      </p>
      <p>
        <label>
          Hora <input type="time" value={hora} onChange={(e) => setHora(e.target.value)} required />
        </label>
      </p>
      <p className="tudo">
        <label>
          Duração{' '}
          <select value={duracao} onChange={(e) => setDuracao(Number(e.target.value))}>
            {duracoes.map((minutos) => (
              <option key={minutos} value={minutos}>
                {formatarDuracao(minutos)}
              </option>
            ))}
          </select>
        </label>
      </p>
      {erro && (
        <p className="erro" role="alert">
          {erro}
        </p>
      )}
      <button type="submit">{agendamento ? 'Salvar alteração' : 'Adicionar'}</button>
      {agendamento && (
        <button type="button" className="secundario" onClick={onDesistir}>
          Desistir da alteração
        </button>
      )}
    </form>
  )
}

export default FormularioAgendamento
