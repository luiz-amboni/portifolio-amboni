import type { Project } from './projects';

// Cada galeria acompanha a ordem das etapas do projeto.
export const legacyPreviews: Record<string, NonNullable<Project['images']>> = {
  'isafe-checkout': [
    {
      src: '/projetos/isafe-checkout/carrinho.webp',
      alt: 'Checkout da iSafe com identificação, itens do pedido e desconto no Pix.',
      caption: 'Resumo da compra',
      demo: true,
    },
    {
      src: '/projetos/isafe-checkout/entrega.webp',
      alt: 'Endereço de demonstração e opções de entrega ou retirada na loja.',
      caption: 'Opções de entrega',
      demo: true,
    },
    {
      src: '/projetos/isafe-checkout/pagamento.webp',
      alt: 'Checkout com as formas de pagamento e o total do pedido atualizado.',
      caption: 'Pix ou cartão',
      demo: true,
    },
  ],
  'sheets-griptape': [
    {
      src: '/projetos/sheets-griptape/colecao.webp',
      alt: 'Página inicial da Sheets com o destaque Direto da pista e a foto de um skatista.',
      caption: 'Destaque da coleção',
      demo: true,
    },
    {
      src: '/projetos/sheets-griptape/produto.webp',
      alt: 'Camiseta Bandeira Sheets com galeria, descrição e escolha de tamanho.',
      caption: 'Cor e tamanho',
      demo: true,
    },
    {
      src: '/projetos/sheets-griptape/sacola.webp',
      alt: 'Sacola sobre a página do produto com tamanho, quantidade, frete e total.',
      caption: 'Sacola',
      demo: true,
    },
  ],
  horus: [
    {
      src: '/projetos/horus/edital.svg',
      alt: 'Ilustração do Horus destacando os requisitos de um disjuntor no edital.',
      caption: 'Ilustração · Leitura',
    },
    {
      src: '/projetos/horus/comparacao.svg',
      alt: 'Ilustração do cruzamento de corrente e tensão entre edital e catálogo.',
      caption: 'Ilustração · Comparação',
    },
    {
      src: '/projetos/horus/revisao.svg',
      alt: 'Ilustração da separação entre itens para a proposta e dúvidas para a equipe.',
      caption: 'Ilustração · Revisão',
    },
  ],
  'marketpulse-br': [
    {
      src: '/projetos/marketpulse-br/mercado.webp',
      alt: 'Painel do MarketPulse BR com produtos e tendências de busca simuladas.',
      caption: 'Visão do mercado',
      demo: true,
    },
    {
      src: '/projetos/marketpulse-br/analise.webp',
      alt: 'Exemplo de análise de um fone com demanda, concorrência, margem e tendência.',
      caption: 'Como a nota é calculada',
      demo: true,
    },
    {
      src: '/projetos/marketpulse-br/lista.webp',
      alt: 'Lista de produtos de demonstração escolhidos para acompanhamento.',
      caption: 'Produtos salvos',
      demo: true,
    },
  ],
  'orcamentos-joias': [
    {
      src: '/projetos/orcamentos-joias/lentes.webp',
      alt: 'Proposta da Damma com foto de exemplo, lentes, desconto e parcelamento.',
      caption: 'Proposta de lentes',
      demo: true,
    },
    {
      src: '/projetos/orcamentos-joias/comparar.webp',
      alt: 'Duas propostas de lentes com preços e condições diferentes lado a lado.',
      caption: 'Comparação de opções',
      demo: true,
    },
    {
      src: '/projetos/orcamentos-joias/resumo.webp',
      alt: 'Texto da proposta selecionada para revisão antes de copiar.',
      caption: 'Resumo para WhatsApp',
      demo: true,
    },
    {
      src: '/projetos/orcamentos-joias/joias.webp',
      alt: 'Outra aplicação do orçamento com um anel, valor de entrada e parcelas.',
      caption: 'Proposta de joalheria',
      demo: true,
    },
  ],
};
