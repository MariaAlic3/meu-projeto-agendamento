import { somarDias } from '../utils/datas'

interface SeletorDiaProps {
  dia: string
  hoje: string
  onMudar: (dia: string) => void
}

function SeletorDia({ dia, hoje, onMudar }: SeletorDiaProps) {
  return (
    <div className="seletor">
      <button type="button" className="secundario" onClick={() => onMudar(somarDias(dia, -1))}>
        Dia anterior
      </button>
      <button type="button" className="secundario" onClick={() => onMudar(somarDias(dia, 1))}>
        Próximo dia
      </button>
      <label>
        Escolher o dia
        {/* Apagar o campo devolve "" — nesse caso o dia atual é mantido. */}
        <input type="date" value={dia} onChange={(e) => e.target.value && onMudar(e.target.value)} />
      </label>
      {dia !== hoje && (
        <button type="button" className="secundario" onClick={() => onMudar(hoje)}>
          Voltar para hoje
        </button>
      )}
    </div>
  )
}

export default SeletorDia
