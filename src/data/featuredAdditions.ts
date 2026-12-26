import type { Project } from './projects';

export const featuredAdditions: Project[] = [
  {
    slug: 'influ-gym',
    name: 'InfluGym',
    tagline: 'A academia identifica quem indicou cada aluno. O parceiro acompanha a comissão pelo celular.',
    category: 'Indicações para academias',
    period: 'Dez/2026',
    status: 'prototipo',
    problem:
      'Uma pessoa pede informações pelo link de uma treinadora e só se matricula dias depois. Como reconhecer a indicação e mostrar à treinadora quando ela vai receber?',
    steps: [
      {
        icon: 'phone',
        label: 'Convite',
        title: 'Cada parceiro tem seu link',
        text: 'O parceiro copia o código da campanha ou compartilha o convite pelo WhatsApp. O link identifica quem fez a indicação.',
        image: 0,
      },
      {
        icon: 'check',
        label: 'Matrícula',
        title: 'O parceiro acompanha a visita',
        text: 'A lista mostra quem pediu informações, agendou uma visita ou fez a matrícula. A equipe da academia confirma o pagamento.',
        image: 1,
      },
      {
        icon: 'card',
        label: 'Comissão',
        title: 'O extrato explica cada valor',
        text: 'O parceiro vê quanto já recebeu, o que está liberado e quais comissões ainda aguardam o fim do prazo de 14 dias.',
        image: 2,
      },
    ],
    question: 'E se o aluno pedir reembolso?',
    decision:
      'Vinculei cada comissão ao pagamento que a gerou. Se a academia devolver o dinheiro, o ajuste vale só para aquela venda. As demais indicações continuam no extrato.',
    stack: ['PHP', 'PostgreSQL', 'JavaScript', 'CSS'],
    images: [
      {
        src: '/projetos/influ-gym/parceiro.webp',
        alt: 'Painel do parceiro com código de indicação e resumo das comissões',
        caption: 'Código pessoal e desempenho da campanha',
        demo: true,
      },
      {
        src: '/projetos/influ-gym/indicacoes.webp',
        alt: 'Lista de indicações com visitas agendadas e matrículas confirmadas',
        caption: 'Situação de cada indicação',
        demo: true,
      },
      {
        src: '/projetos/influ-gym/ganhos.webp',
        alt: 'Extrato com comissões liberadas e em carência',
        caption: 'Valores e datas de liberação',
        demo: true,
      },
      {
        src: '/projetos/influ-gym/parceiro-mobile.webp',
        alt: 'Tela inicial do parceiro no celular',
        caption: 'Compartilhamento pelo celular',
        demo: true,
      },
      {
        src: '/projetos/influ-gym/indicacoes-mobile.webp',
        alt: 'Filtro por etapa das indicações no celular',
        caption: 'Visitas e matrículas no celular',
        demo: true,
      },
      {
        src: '/projetos/influ-gym/ganhos-mobile.webp',
        alt: 'Extrato das comissões no celular',
        caption: 'Consulta dos ganhos pelo celular',
        demo: true,
      },
    ],
    note: 'Demonstração local com nomes, indicações e valores fictícios. A confirmação dos pagamentos é manual nesta versão.',
  },
  {
    slug: 'crm-juridico',
    name: 'CRM-ADV',
    tagline: 'O escritório vê o que vence hoje e pode conferir, dia por dia, como chegou a cada prazo.',
    category: 'Gestão jurídica',
    period: 'Nov a dez/2026',
    status: 'prototipo',
    problem:
      'Uma data solta na agenda não explica qual intimação deu origem ao prazo, quais dias ficaram de fora ou se outra pessoa já conferiu a conta.',
    steps: [
      {
        icon: 'file',
        label: 'Intimação',
        title: 'A intimação vira uma tarefa',
        text: 'A equipe cola o texto do tribunal. O sistema procura o processo e as datas para preencher o cadastro do prazo.',
        image: 1,
      },
      {
        icon: 'calendar',
        label: 'Contagem',
        title: 'Cada dia tem uma explicação',
        text: 'Uma tabela mostra os dias que entraram na conta e os que ficaram de fora. A equipe pode comparar o resultado com a data do tribunal.',
        image: 2,
      },
      {
        icon: 'check',
        label: 'Revisão',
        title: 'Uma segunda pessoa confere',
        text: 'A ficha registra as duas conferências. A agenda destaca o vencimento e mostra os lembretes para a equipe se organizar.',
        image: 3,
      },
    ],
    question: 'Como encontrar a origem de uma diferença?',
    decision:
      'Coloquei a data informada pelo tribunal ao lado da calculada pelo sistema. Se elas divergirem, o advogado pode rever o início da contagem, os feriados e os dias excluídos antes de confirmar.',
    stack: ['React', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL'],
    images: [
      {
        src: '/projetos/crm-juridico/hoje.webp',
        alt: 'Painel de tarefas e vencimentos do dia com um caso fictício',
        caption: 'Visão diária do escritório',
        demo: true,
      },
      {
        src: '/projetos/crm-juridico/intimacao.webp',
        alt: 'Campo para inserir a intimação no cadastro de um prazo',
        caption: 'Cadastro a partir do texto da intimação',
        demo: true,
      },
      {
        src: '/projetos/crm-juridico/contagem.webp',
        alt: 'Tabela da contagem com os dias considerados e excluídos',
        caption: 'Memória de cálculo, dia por dia',
        demo: true,
      },
      {
        src: '/projetos/crm-juridico/revisao.webp',
        alt: 'Ficha do prazo com registro das conferências e dos lembretes',
        caption: 'Dupla conferência e lembretes',
        demo: true,
      },
      {
        src: '/projetos/crm-juridico/hoje-mobile.webp',
        alt: 'Lista de prioridades do escritório no celular',
        caption: 'Agenda do dia no celular',
        demo: true,
      },
    ],
    note: 'Versão local para demonstração. Os clientes, processos e prazos das telas são fictícios.',
  },
  {
    slug: 'guto-imoveis',
    name: 'Guto Imóveis',
    tagline: 'O visitante descreve o imóvel que procura, compara opções e simula as parcelas na própria ficha.',
    category: 'Busca de imóveis',
    period: 'Nov/2026',
    status: 'prototipo',
    problem:
      'Quem procura um apartamento na praia pode ainda não ter escolhido a cidade. Queria oferecer um jeito de começar a busca sem exigir que a pessoa preenchesse uma lista de filtros.',
    steps: [
      {
        icon: 'type',
        label: 'Busca',
        title: 'Basta escrever “apartamento na praia”',
        text: 'O site identifica o tipo de imóvel e a região. Os filtros aparecem logo abaixo da frase para a pessoa corrigir ou refinar a busca.',
        image: 1,
      },
      {
        icon: 'bookmark',
        label: 'Favoritos',
        title: 'As opções preferidas ficam salvas',
        text: 'A ficha reúne fotos, área, quartos e vagas. O visitante pode guardar o imóvel no navegador ou abrir o WhatsApp com a referência já preenchida.',
        image: 2,
      },
      {
        icon: 'chart',
        label: 'Parcelas',
        title: 'E se a entrada for maior?',
        text: 'O visitante ajusta o valor de entrada e o prazo. O simulador atualiza a estimativa e permite comparar parcelas fixas e decrescentes.',
        image: 3,
      },
    ],
    question: 'Como apresentar o mesmo catálogo de três formas?',
    decision:
      'Separei a busca, os favoritos e o simulador do desenho das páginas. Assim pude testar uma revista, uma interface de aplicativo e uma vitrine inspirada em cartazes de cinema com os mesmos imóveis.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    metrics: [
      { value: '3', label: 'direções visuais' },
      { value: '87', label: 'imóveis no catálogo de teste' },
      { value: '9', label: 'cidades representadas' },
    ],
    images: [
      {
        src: '/projetos/guto-imoveis/vitrine.webp',
        alt: 'Vitrine de imóveis com fotografia aérea e busca em destaque',
        caption: 'Página inicial da versão Cinema',
        demo: true,
      },
      {
        src: '/projetos/guto-imoveis/busca.webp',
        alt: 'Busca por apartamento na praia com filtros de tipo e região',
        caption: 'Resultados para “apartamento na praia”',
        demo: true,
      },
      {
        src: '/projetos/guto-imoveis/ficha.webp',
        alt: 'Ficha de apartamento com fotografia, características e opção de salvar',
        caption: 'Detalhes do imóvel e contato com o corretor',
        demo: true,
      },
      {
        src: '/projetos/guto-imoveis/simulacao.webp',
        alt: 'Simulação com controles de entrada, prazo e tipo de parcela',
        caption: 'Simulação ilustrativa de parcelas',
        demo: true,
      },
      {
        src: '/projetos/guto-imoveis/vitrine-mobile.webp',
        alt: 'Vitrine da imobiliária com busca pelo celular',
        caption: 'Página inicial no celular',
        demo: true,
      },
    ],
    note: 'Protótipo local. Os nomes dos residenciais, códigos e valores são exemplos para demonstrar a navegação.',
  },
];
