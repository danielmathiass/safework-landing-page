const defaultWhatsAppPhone = '5598999999999'

export const siteContent = {
  navigation: [
    { href: '#como-funciona', label: 'Como funciona' },
    { href: '#solucao', label: 'Solução' },
    { href: '#beneficios', label: 'Benefícios' },
    { href: '#sobre', label: 'Sobre' },
  ],
  contact: {
    phone: import.meta.env.VITE_WHATSAPP_PHONE || defaultWhatsAppPhone,
    message:
      'Olá! Quero entender como a SafeWork pode apoiar a segurança da minha operação.',
  },
  problems: [
    {
      index: '01',
      title: 'Cobertura limitada',
      description: 'Nem toda área, turno ou atividade consegue ser acompanhada com a mesma atenção.',
    },
    {
      index: '02',
      title: 'Desvios sem registro',
      description: 'Ocorrências não documentadas dificultam análises e decisões baseadas em fatos.',
    },
    {
      index: '03',
      title: 'Padrões invisíveis',
      description: 'Recorrências se escondem na rotina e se tornam mais difíceis de interromper.',
    },
  ],
  process: [
    ['01', 'Captura', 'Imagens autorizadas registram recortes reais da rotina industrial.'],
    ['02', 'Análise', 'A SafeWork identifica elementos e situações definidos para cada validação.'],
    ['03', 'Estruturação', 'Os sinais encontrados são organizados em registros comparáveis.'],
    ['04', 'Decisão', 'A equipe de SST interpreta as evidências e direciona ações preventivas.'],
  ],
  outputs: [
    'Distribuição de ocorrências por contexto',
    'Recorrências que merecem investigação',
    'Evidências visuais organizadas',
    'Indicadores para acompanhar a validação',
  ],
  benefits: [
    'Amplia a base de evidências sem substituir o olhar técnico.',
    'Ajuda a priorizar conversas, inspeções e ações de prevenção.',
    'Transforma registros dispersos em aprendizado operacional.',
  ],
  sectors: ['Indústria de transformação', 'Construção', 'Logística', 'Energia e operações de campo'],
} as const
