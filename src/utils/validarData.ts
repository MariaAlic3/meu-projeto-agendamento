/**
 * Recusa marcar em um dia que já passou. Um agendamento antigo ainda pode ser
 * corrigido, desde que a data dele não mude.
 */
export function validarData(data: string, hoje: string, dataAtual?: string): string | undefined {
  if (data >= hoje || data === dataAtual) return undefined
  return 'Essa data já passou. Escolha hoje ou um dia à frente.'
}
