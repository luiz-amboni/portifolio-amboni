import { adStudio } from './adStudio';
import { otherWork } from './otherWork';
import { legacyPreviews } from './legacyPreviews';
import { shops } from './shops';
import { featuredAdditions } from './featuredAdditions';

/**
 * Contagens conferidas nos repositórios locais em 25/12/2026.
 * Os números descrevem o escopo do trabalho. Protótipos têm status próprio.
 * Somente sites públicos e bibliotecas abertas recebem links externos.
 */
export type ProjectStatus = 'producao' | 'entregue' | 'interno' | 'prototipo';

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'site' | 'repo' | 'npm' | 'docs';
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  /** true = print de tela de sistema interno com dados de demonstração */
  demo?: boolean;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectStep {
  icon:
    | 'bag'
    | 'calendar'
    | 'chat'
    | 'store'
    | 'phone'
    | 'file'
    | 'check'
    | 'bell'
    | 'truck'
    | 'card'
    | 'type'
    | 'palette'
    | 'shirt'
    | 'ticket'
    | 'scan'
    | 'pin'
    | 'compare'
    | 'laptop'
    | 'box'
    | 'sliders'
    | 'music'
    | 'chart'
    | 'bookmark'
    | 'glasses';
  label: string;
  title: string;
  text: string;
  /** Índice na galeria somente quando existe uma imagem compatível com a etapa. */
  image?: number;
}

export interface Project {
  slug: string;
  name: string;
  /** o que o sistema resolve, em uma linha */
  tagline: string;
  category: string;
  period: string;
  status: ProjectStatus;
  /** o problema de negócio, sem jargão */
  problem: string;
  steps: [ProjectStep, ProjectStep, ProjectStep];
  question: string;
  decision: string;
  stack: string[];
  metrics?: ProjectMetric[];
  images?: ProjectImage[];
  links?: ProjectLink[];
  /** por que não há link, quando não há */
  note?: string;
  featured?: boolean;
}

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  producao: 'Em produção',
  entregue: 'Entregue',
  interno: 'Sistema interno',
  prototipo: 'Protótipo',
};

export const projects: Project[] = [
  {
    slug: 'isafe-crm',
    name: 'iSafe CRM',
    tagline: 'Um ano de acompanhamento pelo WhatsApp após a compra.',
    category: 'Pós-venda e atendimento',
    period: 'Desde abr/2026',
    status: 'producao',
    featured: true,
    problem:
      'Quem comprou precisa de uma dica de uso? Já respondeu? A equipe precisava descobrir isso sem procurar em várias conversas.',
    steps: [
      {
        icon: 'bag',
        label: 'Venda',
        title: 'A loja registra a compra',
        text: 'O pedido vem do Bling, o sistema de vendas da loja. O produto comprado define quais mensagens vão ajudar aquele cliente.',
        image: 0,
      },
      {
        icon: 'calendar',
        label: 'Agenda',
        title: 'Cada contato tem sua hora',
        text: 'O painel mostra quando falar com o cliente, o que já foi enviado e quais pedidos ainda precisam de atenção.',
        image: 1,
      },
      {
        icon: 'chat',
        label: 'Retorno',
        title: 'A equipe vê quem respondeu',
        text: 'As respostas do WhatsApp ficam junto do pedido. A equipe também vê se a mensagem chegou, foi lida ou falhou.',
        image: 0,
      },
    ],
    question: 'Como evitar mensagens repetidas?',
    decision:
      'Criei uma fila única de envio. Antes de mandar uma mensagem, o sistema marca que já está cuidando dela. Se outra rotina tentar enviar a mesma mensagem, ela encontra essa marca e para.',
    stack: ['Node.js', 'PostgreSQL', 'React', 'TypeScript', 'WhatsApp Cloud API', 'Bling'],
    metrics: [
      { value: '365', label: 'dias de acompanhamento' },
      { value: '35', label: 'telas do sistema' },
    ],
    images: [
      {
        src: '/projetos/crm-dashboard.jpg',
        alt: 'Painel do iSafe CRM com indicadores de mensagens',
        caption: 'Entregas, leituras e pendências do dia',
        demo: true,
      },
      {
        src: '/projetos/crm-pipeline.jpg',
        alt: 'Pedidos organizados por etapa do pós-venda',
        caption: 'Contatos do 3º ao 365º dia após a compra',
        demo: true,
      },
      {
        src: '/projetos/crm-custos.jpg',
        alt: 'Painel de custos do WhatsApp por dia e categoria',
        caption: 'Custos das automações',
        demo: true,
      },
    ],
    note: 'O painel é de uso interno. As capturas mostram a interface com dados de demonstração.',
  },

  ...featuredAdditions,
  {
    slug: 'isafe-techstore',
    name: 'iSafe TechStore',
    tagline: 'Uma loja que ajuda a escolher um iPhone seminovo ou personalizar um presente.',
    category: 'Loja virtual',
    period: 'Desde abr/2026',
    status: 'producao',
    problem:
      'Na mesma loja, quem compra um celular quer saber se há marcas de uso. Quem procura um copo de presente quer saber se pode gravar um nome.',
    steps: [
      {
        icon: 'store',
        label: 'Vitrine',
        title: 'A equipe monta a vitrine',
        text: 'Pelo editor da loja, a equipe escolhe as coleções e os produtos que quer destacar em cada campanha.',
        image: 0,
      },
      {
        icon: 'phone',
        label: 'Escolha',
        title: 'Cada produto explica o que importa',
        text: 'No iPhone, o cliente vê como a loja classifica o estado do aparelho. No copo Stanley, escolhe o modelo e pode pedir a gravação pelo WhatsApp.',
        image: 1,
      },
      {
        icon: 'bag',
        label: 'Compra',
        title: 'As escolhas vão no carrinho',
        text: 'Quando a pessoa decide comprar, o carrinho leva as opções selecionadas até a página de pagamento.',
      },
    ],
    question: 'Como a vitrine acompanha o estoque?',
    decision:
      'Separei os banners dos dados do catálogo. A equipe pode mudar a campanha, e a loja continua buscando preço e disponibilidade no cadastro de cada produto.',
    stack: ['Shopify', 'Liquid', 'JavaScript', 'CSS'],
    metrics: [{ value: '53', label: 'seções para montar a loja' }],
    images: [
      {
        src: '/projetos/safeimports-desktop.jpg',
        alt: 'Página inicial da loja iSafe TechStore no computador',
        caption: 'Vitrine da loja na Shopify',
      },
      {
        src: '/projetos/safeimports-mobile.jpg',
        alt: 'Página inicial da iSafe TechStore no celular',
        caption: 'Vitrine no celular',
      },
    ],
    links: [{ label: 'Visitar a loja', url: 'https://www.safeimports.com.br', kind: 'site' }],
  },

  {
    slug: 'vear-b2g',
    name: 'VEAR',
    tagline: 'O sistema lê atas de licitação e avisa quando o prazo vai vencer.',
    category: 'Licitações públicas',
    period: 'Desde abr/2026',
    status: 'producao',
    featured: true,
    problem:
      'Até quando vale o preço combinado com um órgão público? A resposta estava em um documento chamado ata. As notas fiscais ficavam em outro lugar.',
    steps: [
      {
        icon: 'file',
        label: 'Ata',
        title: 'A equipe envia o documento',
        text: 'O sistema lê o arquivo em PDF e identifica o órgão público, o número da ata e o período em que ela vale.',
      },
      {
        icon: 'check',
        label: 'Conferência',
        title: 'A equipe confere as informações',
        text: 'No painel, a equipe revisa as datas e consulta as notas fiscais que vieram do sistema de vendas.',
      },
      {
        icon: 'bell',
        label: 'Aviso',
        title: 'O prazo aparece antes de vencer',
        text: 'A equipe escolhe quando quer receber o aviso. No site, qualquer pessoa pode consultar as atas em vigor e falar com a empresa.',
      },
    ],
    question: 'Qual data vale?',
    decision:
      'O painel da equipe e o portal de consulta usam a mesma data de vencimento. Para acompanhar novas licitações, a equipe também tem um radar de oportunidades.',
    stack: ['TypeScript', 'React', 'Node.js', 'Prisma', 'PostgreSQL', 'BullMQ', 'Redis'],
    images: [
      {
        src: '/projetos/vear-desktop.jpg',
        alt: 'Portal público de consulta de atas da VEAR',
        caption: 'Consulta pública de atas',
      },
      {
        src: '/projetos/vear-mobile.jpg',
        alt: 'Portal da VEAR aberto no celular',
        caption: 'Portal no celular',
      },
    ],
    links: [{ label: 'Visitar a VEAR', url: 'https://veartech.com.br', kind: 'site' }],
    note: 'A gestão de documentos e os alertas ficam no painel interno.',
  },

  {
    slug: 'isafe-checkout',
    images: legacyPreviews['isafe-checkout'],
    name: 'iSafe Checkout',
    tagline: 'O cliente confere o frete e o prazo antes de pagar por Pix ou cartão.',
    category: 'Pagamentos',
    period: 'Desde jun/2026',
    status: 'producao',
    featured: true,
    problem:
      'O cliente queria saber quando o pedido chegaria. Já a equipe precisava identificar compras pagas que ainda não apareciam na lista de pedidos da loja.',
    steps: [
      {
        image: 0,
        icon: 'bag',
        label: 'Carrinho',
        title: 'A loja confere os itens',
        text: 'Ao abrir a página de pagamento, o sistema confere se os produtos do carrinho continuam disponíveis.',
      },
      {
        image: 1,
        icon: 'truck',
        label: 'Entrega',
        title: 'O prazo fica explicado',
        text: 'O cliente vê o custo do frete, o tempo de preparo da loja e quantos dias a transportadora leva para entregar.',
      },
      {
        image: 2,
        icon: 'card',
        label: 'Pagamento',
        title: 'O pagamento vira um pedido',
        text: 'O cliente paga por Pix com QR Code ou por cartão. A confirmação do pagamento dá início ao registro do pedido na loja.',
      },
    ],
    question: 'E se o pagamento for aprovado e o pedido não aparecer?',
    decision:
      'Criei uma conferência diária que cruza pagamentos e pedidos. O sistema tenta registrar as compras que faltam e avisa a equipe quando precisa de ajuda.',
    stack: ['Next.js', 'JavaScript', 'Shopify', 'Mercado Pago', 'PayPal', 'Frenet'],
    metrics: [
      { value: '3', label: 'etapas de compra' },
      { value: '2', label: 'formas de pagamento' },
    ],
    links: [{ label: 'Visitar a loja iSafe', url: 'https://www.safeimports.com.br', kind: 'site' }],
    note: 'Para chegar à página de pagamento, abra o carrinho da loja.',
  },

  {
    slug: 'amboni-ui',
    name: '@amboni/ui',
    tagline: 'Um teste avisa se as cores do botão dificultam a leitura.',
    category: 'Design de interfaces',
    period: 'Desde jul/2026',
    status: 'producao',
    featured: true,
    problem:
      'Em um sistema de atendimento, as letras brancas quase sumiam sobre o fundo azul de um botão. Havia dificuldade parecida em outros textos da tela.',
    steps: [
      {
        icon: 'type',
        label: 'Leitura',
        title: 'O botão era difícil de ler',
        text: 'Ao medir a diferença entre o branco do texto e o azul do fundo, encontrei uma relação de contraste de 2,91 para 1.',
      },
      {
        icon: 'palette',
        label: 'Cor',
        title: 'Mudei o tom do azul',
        text: 'Com um azul mais escuro, o texto branco ganhou destaque. A relação de contraste subiu para 6,10 para 1.',
      },
      {
        icon: 'check',
        label: 'Teste',
        title: 'O teste acompanha as próximas mudanças',
        text: 'Se uma nova cor ficar abaixo do limite definido para aquele texto, um teste automático avisa quem está criando a tela.',
      },
    ],
    question: 'Como levar o cuidado a outras telas?',
    decision:
      'Reuni botões, campos e tabelas em um conjunto que a iSafe e a VEAR podem reutilizar. Cada marca mantém suas próprias cores, tanto na tela clara quanto na escura.',
    stack: ['React', 'TypeScript', 'CSS', 'Vitest', 'npm'],
    metrics: [
      { value: '39', label: 'peças de interface' },
      { value: '2', label: 'sistemas que usam as peças' },
    ],
    images: [
      {
        src: '/projetos/amboni-ui-desktop.jpg',
        alt: 'Documentação de componentes da biblioteca @amboni/ui',
        caption: 'Componentes com exemplos interativos',
      },
      {
        src: '/projetos/amboni-ui-mobile.jpg',
        alt: 'Documentação da biblioteca @amboni/ui no celular',
        caption: 'Documentação no celular',
      },
    ],
    links: [
      { label: 'Ver documentação', url: 'https://luiz-amboni.github.io/amboni-ui/', kind: 'docs' },
      { label: 'Pacote no npm', url: 'https://www.npmjs.com/package/@amboni/ui', kind: 'npm' },
      { label: 'Código no GitHub', url: 'https://github.com/luiz-amboni/amboni-ui', kind: 'repo' },
    ],
  },

  ...shops,
  {
    slug: 'sheets-griptape',
    images: legacyPreviews['sheets-griptape'],
    name: 'Sheets Griptape',
    tagline: 'A marca lança coleções e controla o estoque de cada cor e tamanho.',
    category: 'Loja de roupas',
    period: 'Jul a out/2026',
    status: 'entregue',
    problem:
      'Uma estampa pode ter várias cores, tamanhos e fotos. A marca queria atualizar a vitrine por conta própria sempre que chegasse uma coleção.',
    steps: [
      {
        image: 0,
        icon: 'shirt',
        label: 'Coleção',
        title: 'A equipe escolhe os destaques',
        text: 'No painel, a marca cadastra as peças, atualiza fotos e preços e decide quais estampas aparecem na página inicial.',
      },
      {
        image: 1,
        icon: 'palette',
        label: 'Escolha',
        title: 'A pessoa combina cor e tamanho',
        text: 'A página da camiseta reúne as opções da peça. A equipe controla a quantidade disponível de cada combinação.',
      },
      {
        image: 2,
        icon: 'bag',
        label: 'Carrinho',
        title: 'A compra segue para o pagamento',
        text: 'O carrinho aceita cupons. Preparei a loja para consultar o frete pelo Melhor Envio e receber pelo Mercado Pago.',
      },
    ],
    question: 'Como mostrar seis fotos no celular?',
    decision:
      'Nos testes, as miniaturas da camiseta empurravam a página toda para o lado. Limitei esse movimento à faixa de fotos. A imagem principal e as opções de compra ficam no lugar.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
    metrics: [{ value: '13', label: 'estampas na coleção de 2026' }],
    note: 'Projeto entregue. O lançamento público e a validação de compras reais ficaram para uma etapa posterior.',
  },

  {
    slug: 'place-lounge',
    name: 'Place Lounge',
    tagline: 'Da escolha da festa à leitura do ingresso na entrada, tudo passa pelo mesmo site.',
    category: 'Eventos e bilheteria',
    period: 'Jun/2026',
    status: 'entregue',
    problem:
      'A casa queria vender ingressos no próprio site e acompanhar o evento até a chegada dos convidados. A versão entregue usa pagamento de demonstração.',
    steps: [
      {
        icon: 'calendar',
        label: 'Agenda',
        title: 'A pessoa escolhe a festa',
        text: 'O visitante consulta as datas, vê fotos de eventos anteriores e escolhe um lote de ingressos.',
        image: 1,
      },
      {
        icon: 'ticket',
        label: 'Ingresso',
        title: 'A compra gera um ingresso',
        text: 'Na demonstração, a pessoa simula o Pix e recebe um ingresso com QR Code. Na área do cliente, pode consultar os ingressos e pedir cancelamento.',
        image: 2,
      },
      {
        icon: 'scan',
        label: 'Entrada',
        title: 'A portaria confere o código',
        text: 'A equipe lê o QR Code na entrada. Pelo painel do evento, também pode consultar a lista de convidados e gerenciar os lotes.',
      },
    ],
    question: 'Como testar a entrada antes da festa?',
    decision:
      'Separei a simulação da cobrança real. Assim, a equipe pode percorrer a compra, gerar um ingresso e testar a leitura na portaria sem movimentar dinheiro.',
    stack: ['Next.js', 'React', 'TypeScript', 'SQLite', 'Mercado Pago', 'Motion'],
    images: [
      {
        src: '/projetos/place-01-hero.jpg',
        alt: 'Abertura do site do Place Lounge',
        caption: 'Página inicial',
      },
      {
        src: '/projetos/place-02-agenda.jpg',
        alt: 'Datas e eventos do Place Lounge',
        caption: 'Agenda de eventos',
      },
      {
        src: '/projetos/place-04-checkout.jpg',
        alt: 'Primeira etapa da compra no Place Lounge com os lotes disponíveis',
        caption: 'Escolha de ingressos por lote',
        demo: true,
      },
      {
        src: '/projetos/place-03-galeria.jpg',
        alt: 'Galeria de fotos das festas do Place Lounge',
        caption: 'Galeria de festas',
      },
    ],
    note: 'Projeto entregue com pagamento em modo de demonstração.',
  },

  {
    slug: 'dra-laura-folchini',
    name: 'Dra. Laura Folchini',
    tagline: 'O paciente escolhe o tratamento e a unidade antes de falar com o consultório.',
    category: 'Site de dermatologia',
    period: 'Mar/2026',
    status: 'producao',
    problem:
      'A médica atende em duas unidades. Para procurar um horário, a recepção precisava saber o que a pessoa buscava e onde queria ser atendida.',
    steps: [
      {
        icon: 'file',
        label: 'Tratamento',
        title: 'O visitante tira as primeiras dúvidas',
        text: 'O site apresenta a médica e explica os procedimentos em linguagem simples. A pessoa pode consultar as dúvidas frequentes.',
        image: 0,
      },
      {
        icon: 'pin',
        label: 'Unidade',
        title: 'O paciente escolhe onde ir',
        text: 'Depois de escolher um tratamento, a pessoa indica em qual das duas unidades prefere ser atendida.',
        image: 1,
      },
      {
        icon: 'chat',
        label: 'Contato',
        title: 'A mensagem já inclui as escolhas',
        text: 'O paciente confere a mensagem e decide se quer enviá-la pelo WhatsApp. A recepção recebe o tratamento e o local escolhidos.',
      },
    ],
    question: 'Quem confirma o horário?',
    decision:
      'A recepção já organizava a agenda pelo WhatsApp. Mantive a confirmação com a equipe. A preferência de unidade na mensagem indica qual agenda consultar.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    images: [
      {
        src: '/projetos/dra-laura-desktop.jpg',
        alt: 'Página inicial do site da Dra. Laura Folchini',
        caption: 'Apresentação do consultório',
      },
      {
        src: '/projetos/dra-laura-mobile.jpg',
        alt: 'Site da Dra. Laura Folchini no celular',
        caption: 'Navegação no celular',
      },
    ],
    links: [
      { label: 'Visitar o site', url: 'https://dralaurafolchini.com.br', kind: 'site' },
      {
        label: 'Código no GitHub',
        url: 'https://github.com/luiz-amboni/dra-laura-folchini-website',
        kind: 'repo',
      },
    ],
  },

  {
    slug: 'horus',
    images: legacyPreviews['horus'],
    name: 'Horus',
    tagline: 'A inteligência artificial ajuda a comparar o edital com o catálogo da empresa.',
    category: 'Análise de documentos',
    period: 'Mai a ago/2026',
    status: 'interno',
    problem:
      'Dois disjuntores com nomes quase iguais podem suportar correntes diferentes. Antes de oferecer um produto, a equipe precisa conferir cada exigência da compra pública.',
    steps: [
      {
        image: 0,
        icon: 'file',
        label: 'Edital',
        title: 'O sistema lê o que foi pedido',
        text: 'O sistema separa os itens do documento por lote e categoria. Para um disjuntor, por exemplo, a inteligência artificial identifica corrente e tensão.',
      },
      {
        image: 1,
        icon: 'compare',
        label: 'Catálogo',
        title: 'Cada requisito é comparado',
        text: 'O sistema verifica se os dados de cada produto do catálogo correspondem às exigências daquele tipo de equipamento.',
      },
      {
        image: 2,
        icon: 'check',
        label: 'Revisão',
        title: 'A equipe decide o que oferecer',
        text: 'Uma planilha separa os itens da proposta daqueles que ainda precisam de conferência. A equipe revisa as dúvidas antes de seguir.',
      },
    ],
    question: 'Como conferir a leitura da inteligência artificial?',
    decision:
      'No projeto em equipe, cada informação precisa vir com o trecho do documento que a comprova. Se o sistema não encontrar esse trecho no original, deixa a informação em aberto para a equipe revisar.',
    stack: ['Python', 'FastAPI', 'n8n', 'Modelos de linguagem', 'Excel'],
    note: 'Desenvolvido em colaboração. Os editais processados e o catálogo comercial ficam restritos à equipe.',
  },

  {
    slug: 'isafe-b2b',
    name: 'iSafe B2B',
    tagline: 'Uma empresa pede orçamento e vê em 3D como sua marca ficaria no equipamento.',
    category: 'Vendas para empresas',
    period: 'Jul a out/2026',
    status: 'entregue',
    problem:
      'Na hora de pedir um orçamento, o comprador quer ir direto ao ponto. Na reunião, quer ver o equipamento de perto e avaliar a personalização.',
    steps: [
      {
        icon: 'file',
        label: 'Cotação',
        title: 'A empresa diz o que precisa',
        text: 'O site apresenta os equipamentos. Para pedir uma cotação, o comprador informa a empresa, o contato e o que procura.',
        image: 2,
      },
      {
        icon: 'laptop',
        label: 'Reunião',
        title: 'O vendedor mostra o equipamento',
        text: 'Na apresentação, o vendedor escolhe os assuntos conforme as perguntas do cliente e pode girar um notebook em 3D.',
        image: 1,
      },
      {
        icon: 'type',
        label: 'Gravação',
        title: 'O cliente vê o nome na peça',
        text: 'A apresentação simula a gravação a laser com o nome da empresa sobre o notebook. Assim, o cliente consegue visualizar a personalização.',
        image: 1,
      },
    ],
    question: 'E se a reunião for em um lugar sem internet?',
    decision:
      'Incluí os modelos 3D no arquivo que o vendedor leva no computador. Ele pode abrir a apresentação e mostrar a personalização mesmo sem conexão.',
    stack: ['Astro', 'TypeScript', 'JavaScript', 'Three.js'],
    metrics: [{ value: '18', label: 'telas na apresentação guiada' }],
    images: [
      {
        src: '/projetos/isafe-b2b-desktop.jpg',
        alt: 'Página inicial do site da iSafe para empresas',
        caption: 'Site para empresas',
      },
      {
        src: '/projetos/isafe-b2b-laser-3d.png',
        alt: 'Demonstração em 3D da gravação a laser em um notebook',
        caption: 'Simulação interativa na apresentação comercial',
      },
      {
        src: '/projetos/isafe-b2b-cotacao.jpg',
        alt: 'Formulário de cotação de equipamentos da iSafe',
        caption: 'Pedido de cotação',
      },
      {
        src: '/projetos/isafe-b2b-mobile.jpg',
        alt: 'Site da iSafe para empresas no celular',
        caption: 'Versão para celular',
      },
    ],
    note: 'O site e a apresentação foram preparados para a equipe comercial. O site ainda não tem endereço público confirmado.',
  },

  {
    slug: 'marketpulse-br',
    images: legacyPreviews['marketpulse-br'],
    name: 'MarketPulse BR',
    tagline: 'Um painel mostra por que um produto se destaca na comparação com outros.',
    category: 'Análise de mercado',
    period: 'Mai/2026',
    status: 'prototipo',
    problem:
      'Um produto muito procurado pode ter muitos concorrentes. O protótipo ajuda a comparar esses fatores antes de escolher o que vale pesquisar mais a fundo.',
    steps: [
      {
        image: 0,
        icon: 'chart',
        label: 'Procura',
        title: 'A pessoa compara produtos',
        text: 'Com dados de demonstração, o painel mostra a procura por cada item e a quantidade de concorrentes.',
      },
      {
        image: 1,
        icon: 'compare',
        label: 'Análise',
        title: 'A comparação ganha contexto',
        text: 'A ficha do produto também mostra a margem estimada e a tendência de mercado. Esses quatro fatores formam uma nota de 0 a 100.',
      },
      {
        image: 2,
        icon: 'bookmark',
        label: 'Lista',
        title: 'A pessoa escolhe o que acompanhar',
        text: 'É possível abrir a composição da nota e guardar os produtos de interesse em uma lista para acompanhar depois.',
      },
    ],
    question: 'O que uma nota sozinha deixa de fora?',
    decision:
      'Dois itens podem ter a mesma pontuação por motivos diferentes. Mostrei como cada fator pesou na nota para a pessoa distinguir procura alta de margem estimada maior.',
    stack: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Redis'],
    note: 'O painel usa dados de demonstração. As pontuações servem para testar o modelo de análise.',
  },

  {
    slug: 'orcamentos-joias',
    images: legacyPreviews['orcamentos-joias'],
    name: 'Orçamentos de ótica e joalheria',
    tagline: 'O cliente compara até quatro opções, com fotos, entrada e parcelas lado a lado.',
    category: 'Atendimento e vendas',
    period: 'Out/2026',
    status: 'prototipo',
    problem:
      'Se o cliente trocar as lentes ou mudar a entrada, quanto fica a parcela? Ele quer comparar a nova condição com a que acabou de ver.',
    steps: [
      {
        image: 0,
        icon: 'glasses',
        label: 'Proposta',
        title: 'O atendente monta uma opção',
        text: 'No tablet, o atendente escolhe os itens da proposta. No exemplo da ótica, combina uma armação com as lentes.',
      },
      {
        image: 1,
        icon: 'compare',
        label: 'Alternativas',
        title: 'O cliente compara as condições',
        text: 'O atendente faz uma cópia e muda as lentes ou o valor de entrada. A tela mostra fotos, totais e parcelas de até quatro opções.',
      },
      {
        image: 2,
        icon: 'chat',
        label: 'Resumo',
        title: 'O cliente pode levar a proposta',
        text: 'O protótipo prepara um resumo com os valores. O atendente confere, copia o texto e envia pelo WhatsApp quando quiser.',
      },
    ],
    question: 'Como fazer as parcelas fecharem com o total?',
    decision:
      'Fiz as contas em centavos e deixei qualquer ajuste de arredondamento para a última parcela. O resumo enviado ao cliente mostra os mesmos valores da tela.',
    stack: ['JavaScript', 'HTML', 'CSS', 'Node.js'],
    note: 'Protótipo local. As propostas ficam no navegador e o envio da mensagem é manual.',
  },
  ...otherWork,
  adStudio,
];

export const featuredProjects = projects.filter((p) => p.featured);

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
