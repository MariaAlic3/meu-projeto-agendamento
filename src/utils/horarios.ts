/** Opções de duração oferecidas no formulário, em minutos. */
export const DURACOES = [30, 45, 60, 90, 120, 150, 180, 240]

function paraMinutos(hora: string): number {
  const [h, m] = hora.split(':').map(Number)
  return h * 60 + m
}

/** Hora de término (hh:mm), ou undefined se passar da meia-noite. */
export function calcularTermino(inicio: string, duracao: number): string | undefined {
  const fim = paraMinutos(inicio) + duracao
  if (fim >= 24 * 60) return undefined
  const h = String(Math.floor(fim / 60)).padStart(2, '0')
  const m = String(fim % 60).padStart(2, '0')
  return `${h}:${m}`
}

/** Duração em minutos; sem término informado, vale 1 hora. */
export function duracaoDe(inicio?: string, fim?: string): number {
  return inicio && fim ? paraMinutos(fim) - paraMinutos(inicio) : 60
}

/** 90 → "1h30", 45 → "45 min", 120 → "2h". */
export function formatarDuracao(minutos: number): string {
  if (minutos < 60) return `${minutos} min`
  const resto = minutos % 60
  return `${Math.floor(minutos / 60)}h${resto ? String(resto).padStart(2, '0') : ''}`
}
