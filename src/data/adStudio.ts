import type { Project } from './projects';

export const adStudio: Project = {
  slug: 'gestao-anuncios',
  name: 'Gestão de anúncios',
  tagline: 'A equipe encontra as fotos e os textos de cada anúncio e vê o que ainda falta revisar.',
  category: 'Catálogo do Mercado Livre',
  period: 'Set a dez/2026',
  status: 'interno',
  problem:
    'Dois produtos da mesma linha podem ter fotos quase iguais. Como encontrar os arquivos da versão certa e saber se ela já está à venda?',
  steps: [
    {
      icon: 'scan',
      label: 'Busca',
      title: 'Encontre o produto certo',
      text: 'A equipe pesquisa pelo nome ou pela marca. Se houver versões parecidas, pode usar o código de barras para encontrar a que procura.',
      image: 0,
    },
    {
      icon: 'file',
      label: 'Revisão',
      title: 'Confira o que o cliente vai ver',
      text: 'A galeria mostra as fotos na ordem do anúncio. Quem revisa pode conferir a capa e os detalhes e abrir os arquivos de título e descrição.',
      image: 1,
    },
    {
      icon: 'check',
      label: 'Situação',
      title: 'Veja o que ainda falta',
      text: 'O material pode estar pronto enquanto o anúncio continua pausado. O painel separa essas situações e permite localizar as pendências.',
      image: 2,
    },
  ],
  question: 'Se as fotos e o texto estão prontos, o anúncio já está no ar?',
  decision:
    'Separei a revisão dos arquivos da situação no Mercado Livre. Assim, quem consulta o painel sabe quando ainda precisa conferir a publicação.',
  stack: ['HTML', 'CSS', 'JavaScript'],
  images: [
    {
      src: '/projetos/gestao-anuncios/busca.svg',
      alt: 'Uma lupa destaca os materiais de um anúncio em uma pasta ilustrada.',
      caption: 'Exemplo ilustrado da busca por produto',
    },
    {
      src: '/projetos/gestao-anuncios/revisao.svg',
      alt: 'Três imagens ilustrativas em sequência representam a revisão da galeria.',
      caption: 'Exemplo ilustrado da revisão de fotos e textos',
    },
    {
      src: '/projetos/gestao-anuncios/situacao.svg',
      alt: 'Exemplo de material pronto para um anúncio que continua pausado.',
      caption: 'Exemplo ilustrado das duas situações',
    },
  ],
  note: 'As ilustrações explicam o funcionamento do painel interno com exemplos fictícios.',
};
