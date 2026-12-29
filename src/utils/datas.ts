/** Data de hoje no formato aaaa-mm-dd, no fuso do aparelho. */
export function hojeIso(): string {
  const agora = new Date()
  const mes = String(agora.getMonth() + 1).padStart(2, '0')
  const dia = String(agora.getDate()).padStart(2, '0')
  return `${agora.getFullYear()}-${mes}-${dia}`
}

/** Dia da semana em português (ex.: "terça-feira"). */
export function diaDaSemana(dataIso: string): string {
  const [ano, mes, dia] = dataIso.split('-').map(Number)
  return new Date(ano, mes - 1, dia).toLocaleDateString('pt-BR', { weekday: 'long' })
}

/** Soma (ou subtrai) dias de uma data aaaa-mm-dd. */
export function somarDias(dataIso: string, quantidade: number): string {
  const [ano, mes, dia] = dataIso.split('-').map(Number)
  const data = new Date(ano, mes - 1, dia + quantidade)
  const mm = String(data.getMonth() + 1).padStart(2, '0')
  const dd = String(data.getDate()).padStart(2, '0')
  return `${data.getFullYear()}-${mm}-${dd}`
}

/** Converte aaaa-mm-dd para dd/mm/aaaa. */
export function formatarData(dataIso: string): string {
  const [ano, mes, dia] = dataIso.split('-')
  return `${dia}/${mes}/${ano}`
}
