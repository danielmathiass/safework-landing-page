const defaultWhatsAppPhone = '5598983040989'

export const siteContent = {
  navigation: [
    { href: '#problema', label: 'Problema' },
    { href: '#solucao', label: 'Solução' },
    { href: '#como-funciona', label: 'Como funciona' },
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
      description: 'Nenhuma equipe vê a planta inteira, o tempo todo.',
    },
    {
      index: '02',
      title: 'Desvios invisíveis',
      description: 'O que a câmera grava nem sempre vira informação.',
    },
    {
      index: '03',
      title: 'Decisões atrasadas',
      description: 'Sem dados, os padrões só aparecem depois do acidente.',
    },
  ],
  process: [
    ['01', 'As câmeras registram', 'Usamos a infraestrutura que sua operação já tem.'],
    ['02', 'A IA analisa', 'Modelos de visão computacional identificam ausência de EPI, uso inadequado de equipamentos, presença em linha de fogo e exposição a áreas de risco.'],
    ['03', 'Filtramos o ruído', 'Só entram na análise as evidências acima do nível de confiança definido. Menos falso positivo, mais foco no que merece atenção.'],
    ['04', 'Sua equipe recebe inteligência', 'Ocorrências estruturadas em dashboard e relatório, por área, câmera, turno e tipo de desvio.'],
  ],
  businessUses: [
    'Direcionar DDS e treinamentos',
    'Identificar reincidências',
    'Priorizar inspeções',
    'Investigar áreas críticas',
    'Acompanhar comportamento operacional',
    'Apoiar auditorias',
    'Medir evolução entre ciclos',
  ],
  futureCapabilities: [
    'Alertas em tempo real',
    'Detecção de fadiga',
    'Controle de acesso a zonas de risco',
    'Aptidão para operar',
    'Novos modelos de detecção especializados',
  ],
} as const
