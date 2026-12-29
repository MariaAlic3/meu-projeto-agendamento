export interface Agendamento {
  id: number
  cliente: string
  /** E-mail da cliente, para envio da confirmação ("" se ela não tiver) */
  email: string
  servico: string
  /** Data no formato aaaa-mm-dd (exibida na tela como dd/mm/aaaa) */
  data: string
  /** Hora de início no formato hh:mm */
  hora: string
  /**
   * Hora de término no formato hh:mm.
   * Opcional porque agendamentos antigos não têm o término; nesse caso a
   * regra de conflito assume 60 minutos. O formulário sempre informa.
   * Campo criado na etapa "verde" do TDD, porque o teste de conflito o usa.
   */
  horaFim?: string
}
