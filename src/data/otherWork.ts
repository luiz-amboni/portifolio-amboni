import type { Project } from './projects';

export const otherWork: Project[] = [
  {
    slug: 'radar-de-leonida',
    name: 'Radar de Leônida',
    tagline: 'Um editor local que encontra trechos de uma transmissão e prepara prévias verticais.',
    category: 'Automação de vídeo',
    period: 'Nov/2026',
    status: 'prototipo',
    problem: 'Uma reação pode durar poucos segundos em uma transmissão de horas. Criei uma ferramenta que usa as falas para sugerir cortes e deixa a decisão final com quem edita.',
    steps: [
      {
        icon: 'music', label: 'Fala', title: 'Cada frase ganha um horário',
        text: 'O editor transcreve o áudio em português no computador. Quem conhece a parte interessante pode limitar a análise a alguns minutos.',
        image: 0,
      },
      {
        icon: 'sliders', label: 'Cortes', title: 'Onde começa e termina a reação?',
        text: 'A rotina compara pausas, expressões e duração para sugerir até dois trechos sem sobreposição. Se a ação for só visual, dá para marcar os segundos à mão.',
        image: 1,
      },
      {
        icon: 'phone', label: 'Revisão', title: 'O vídeo e a origem ficam juntos',
        text: 'O arquivo vertical preserva o quadro inteiro e reserva espaço para o título. Um registro ao lado do vídeo guarda o link de origem, os créditos e os tempos do corte.',
        image: 2,
      },
    ],
    question: 'O que a transcrição deixou passar?',
    decision: 'Em um teste, o corte terminou assim que uma escolha foi feita. A graça estava na reação que veio depois. Estendi o trecho e mantive a revisão humana antes de qualquer publicação.',
    stack: ['Python', 'faster-whisper', 'FFmpeg', 'Pillow'],
    note: 'As ilustrações explicam o processo. Os vídeos de teste permanecem privados.',
    images: [
      { src: '/projetos/radar-de-leonida/fala.webp', alt: 'Ilustração da onda de áudio com uma frase delimitada na linha do tempo', caption: 'Exemplo de marcação da fala' },
      { src: '/projetos/radar-de-leonida/cortes.webp', alt: 'Duas seleções destacadas na linha do tempo sem sobreposição', caption: 'Exemplo de revisão dos intervalos' },
      { src: '/projetos/radar-de-leonida/vertical.webp', alt: 'Ilustração da prévia vertical ao lado das informações de crédito e origem', caption: 'Esquema dos arquivos exportados' },
    ],
  },
];
