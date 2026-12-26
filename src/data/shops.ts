import type { Project } from './projects';

export const shops: Project[] = [
  {
    slug: 'isafe-iphone',
    name: 'iSafe iPhone',
    tagline: 'A pessoa explora o iPhone em 3D e vê qual aparelho vai entregar e qual quer levar.',
    category: 'Vitrine e troca de iPhones',
    period: 'Dez/2026',
    status: 'prototipo',
    problem:
      'Na troca, a loja precisa saber de dois aparelhos. É fácil confundir a cor e a capacidade de cada um quando as informações chegam em mensagens separadas.',
    steps: [
      {
        icon: 'palette',
        label: 'Cores',
        title: 'A cor muda no próprio aparelho',
        text: 'Um toque troca o acabamento. A pessoa pode girar o modelo para ver como a cor aparece na traseira e nas laterais.',
        image: 0,
      },
      {
        icon: 'phone',
        label: 'Dobra',
        title: 'A tela abre aos poucos',
        text: 'No conceito dobrável, a pessoa arrasta o controle para abrir a tela e gira o aparelho em qualquer posição, até com a tela meio aberta.',
        image: 1,
      },
      {
        icon: 'compare',
        label: 'Troca',
        title: 'Os dois iPhones ficam lado a lado',
        text: 'Depois de informar o estado do iPhone atual, a pessoa escolhe o próximo. Ela confere os dois no resumo e pode pedir uma avaliação pelo WhatsApp.',
        image: 2,
      },
    ],
    question: 'Como testar outra opção sem preencher tudo de novo?',
    decision:
      'Separei os dados dos dois aparelhos. Se a pessoa muda de ideia sobre a capacidade do próximo iPhone, a descrição da tela e da bateria do atual continua ali.',
    stack: ['Liquid', 'HTML', 'CSS', 'JavaScript', 'Three.js'],
    images: [
      {
        src: '/projetos/isafe-iphone/inicio.webp',
        alt: 'Conceito de iPhone em bordô com seletor de cores e controle de rotação',
        caption: 'Escolha do acabamento',
      },
      {
        src: '/projetos/isafe-iphone/duo.webp',
        alt: 'Conceito de iPhone Duo semiaberto acima do controle de abertura da tela',
        caption: 'Abertura da tela em 3D',
      },
      {
        src: '/projetos/isafe-iphone/troca.webp',
        alt: 'iPhone atual e próximo iPhone ao lado das escolhas de modelo, capacidade e cor',
        caption: 'Resumo da troca antes de pedir a avaliação',
      },
      {
        src: '/projetos/isafe-iphone/inicio-mobile.webp',
        alt: 'Vitrine de iPhones com opções de cor no celular',
        caption: 'Escolha de cor no celular',
      },
      {
        src: '/projetos/isafe-iphone/troca-mobile.webp',
        alt: 'Resumo da troca com as imagens dos dois iPhones no celular',
        caption: 'Comparação no celular',
      },
    ],
    note: 'Estudo local de interface com modelos e acabamentos ilustrativos. A equipe da loja faz a avaliação.',
  },
  {
    slug: 'isafe-xiaomi',
    name: 'iSafe Xiaomi',
    tagline: 'Um catálogo por categoria mostra o que cada produto faz em situações do dia a dia.',
    category: 'Catálogo de produtos',
    period: 'Dez/2026',
    status: 'prototipo',
    problem:
      'Quem quer um robô para limpar o tapete pode até saber a marca, mas dificilmente sabe o nome exato do modelo ou o que os números de sucção querem dizer.',
    steps: [
      {
        icon: 'box',
        label: 'Produto',
        title: 'Um produto em destaque',
        text: 'A vitrine apresenta o robô junto da base. A pessoa pode explorar esse modelo ou ir direto ao catálogo completo.',
        image: 0,
      },
      {
        icon: 'store',
        label: 'Categorias',
        title: 'Um atalho para cada categoria',
        text: 'Quem procura um aspirador toca na imagem da categoria e vai até os modelos. A busca também aceita parte do nome do produto.',
        image: 1,
      },
      {
        icon: 'scan',
        label: 'Detalhes',
        title: 'Dá para ver de onde vem a sucção',
        text: 'Ao rolar a página, a ilustração mostra a parte de baixo do robô. O texto ao lado explica como a sucção ajuda a retirar a poeira presa nas fibras do tapete.',
        image: 2,
      },
    ],
    question: 'Como explicar o que acontece embaixo do robô?',
    decision:
      'Usei ilustrações da própria Xiaomi para mostrar a sucção e a detecção de obstáculos. Cada cena acompanha uma explicação curta sobre aquele uso.',
    stack: ['Liquid', 'HTML', 'CSS', 'JavaScript'],
    images: [
      {
        src: '/projetos/isafe-xiaomi/inicio.webp',
        alt: 'Robô aspirador branco diante da base na abertura da vitrine Xiaomi',
        caption: 'Robô aspirador em destaque',
      },
      {
        src: '/projetos/isafe-xiaomi/categorias.webp',
        alt: 'Busca, doze categorias ilustradas e primeira fileira de robôs aspiradores',
        caption: 'Acesso às categorias do catálogo',
      },
      {
        src: '/projetos/isafe-xiaomi/aspiracao.webp',
        alt: 'Ilustração da Xiaomi com o fluxo de ar sob o robô aspirador',
        caption: 'Como a sucção atua sobre o tapete',
      },
      {
        src: '/projetos/isafe-xiaomi/obstaculos.webp',
        alt: 'Cena da Xiaomi com o robô diante de chinelos no chão',
        caption: 'Detecção de obstáculos',
      },
      {
        src: '/projetos/isafe-xiaomi/inicio-mobile.webp',
        alt: 'Destaque do robô aspirador com sua base na tela do celular',
        caption: 'Vitrine no celular',
      },
      {
        src: '/projetos/isafe-xiaomi/catalogo-mobile.webp',
        alt: 'Catálogo Xiaomi com pesquisa de produtos no celular',
        caption: 'Busca no celular',
      },
    ],
    note: 'Prévia local com ilustrações da Xiaomi. As indicações de estoque são uma amostra da interface.',
  },
  {
    slug: 'isafe-mobilidade',
    name: 'iSafe Mobilidade Elétrica',
    tagline:
      'A pessoa encontra o patinete que quer conhecer e leva o modelo certo para a conversa com a loja.',
    category: 'Vitrine de mobilidade elétrica',
    period: 'Dez/2026',
    status: 'prototipo',
    problem:
      'Patinetes de nomes parecidos aparecem ao lado de modelos infantis, karts e acessórios. Quem está escolhendo pelo celular precisa encontrar a linha certa antes de comparar as opções.',
    steps: [
      {
        icon: 'pin',
        label: 'Trajeto',
        title: 'A escolha começa pelo trajeto',
        text: 'A abertura oferece dois caminhos. Quem já sabe o que procura pode ver os modelos. Quem tem dúvidas pode pedir ajuda para escolher de acordo com o percurso.',
        image: 0,
      },
      {
        icon: 'sliders',
        label: 'Filtros',
        title: 'Um toque separa as opções',
        text: 'Os filtros deixam à vista só a linha escolhida, como patinetes infantis ou karts. As fotos e os nomes ficam juntos para facilitar a comparação.',
        image: 1,
      },
      {
        icon: 'chat',
        label: 'Consulta',
        title: 'O modelo vai junto na mensagem',
        text: 'No destaque do Scooter 6 Ultra, a pessoa pode abrir o WhatsApp com o modelo já identificado e tirar dúvidas sobre autonomia e recarga.',
        image: 2,
      },
    ],
    question: 'E se o destaque mudar enquanto a pessoa está lendo?',
    decision:
      'Deixei a troca de destaque nas mãos de quem navega. No celular, o gesto precisa ser claramente lateral para trocar de modelo. Deslizar para baixo continua levando ao catálogo.',
    stack: ['Liquid', 'HTML', 'CSS', 'JavaScript'],
    images: [
      {
        src: '/projetos/isafe-mobilidade/linha.webp',
        alt: 'Dois patinetes diante de um círculo laranja na abertura da vitrine',
        caption: 'Apresentação da linha de patinetes',
      },
      {
        src: '/projetos/isafe-mobilidade/catalogo.webp',
        alt: 'Grade de patinetes com busca e filtros para modelos infantis, karts e acessórios',
        caption: 'Filtros por linha de produto',
      },
      {
        src: '/projetos/isafe-mobilidade/ultra.webp',
        alt: 'Patinete amarelo Electric Scooter 6 Ultra com opção de consultar a loja',
        caption: 'Consulta sobre o modelo escolhido',
      },
      {
        src: '/projetos/isafe-mobilidade/linha-mobile.webp',
        alt: 'Abertura da vitrine de patinetes no celular',
        caption: 'Destaques no celular',
      },
      {
        src: '/projetos/isafe-mobilidade/catalogo-mobile.webp',
        alt: 'Catálogo de mobilidade elétrica com filtros no celular',
        caption: 'Escolha por categoria no celular',
      },
    ],
    note: 'Protótipo local da vitrine. A disponibilidade de cada modelo precisa ser confirmada com a loja.',
  },
  {
    slug: 'isafe-assistencia',
    name: 'iSafe Assistência Técnica',
    tagline: 'A pessoa escolhe uma foto e descreve o problema sem precisar saber o nome da peça.',
    category: 'Atendimento e reparos',
    period: 'Dez/2026',
    status: 'prototipo',
    problem:
      'Quem derrubou um drone sabe contar o que aconteceu, mas talvez não saiba qual peça quebrou. A assistência precisa desse relato para começar a avaliação.',
    steps: [
      {
        icon: 'phone',
        label: 'Avaliação',
        title: 'O primeiro passo é pedir ajuda',
        text: 'Na abertura, a pessoa pode começar o pedido de avaliação ou ir direto à lista de aparelhos atendidos pela loja.',
        image: 0,
      },
      {
        icon: 'laptop',
        label: 'Aparelho',
        title: 'A foto identifica o aparelho',
        text: 'Há cinco opções na tela. Ao escolher iPhone, drone, robô aspirador, MacBook ou Apple Watch, aparecem as perguntas daquele aparelho.',
        image: 1,
      },
      {
        icon: 'chat',
        label: 'Relato',
        title: 'Basta dizer o que aconteceu',
        text: 'Para um drone, dá para marcar “Sofreu uma queda” e indicar outros sintomas. A página reúne as respostas numa mensagem para a assistência.',
        image: 2,
      },
    ],
    question: 'E se a pessoa tocar no aparelho errado?',
    decision:
      'Mantive um relato separado para cada aparelho enquanto a página está aberta. Ao voltar para o drone, a pessoa recupera o que marcou, sem misturar as respostas do iPhone.',
    stack: ['Liquid', 'HTML', 'CSS', 'JavaScript', 'Three.js'],
    images: [
      {
        src: '/projetos/isafe-assistencia/inicio.webp',
        alt: 'iPhone em destaque ao lado da opção de pedir uma avaliação técnica',
        caption: 'Entrada do pedido de avaliação',
      },
      {
        src: '/projetos/isafe-assistencia/aparelhos.webp',
        alt: 'Cinco aparelhos ilustrados e sequência de pedido, orçamento e aprovação do reparo',
        caption: 'Escolha do aparelho e etapas do atendimento',
      },
      {
        src: '/projetos/isafe-assistencia/relato.webp',
        alt: 'Drone selecionado com a opção de queda marcada e espaço para detalhes',
        caption: 'Relato de uma queda do drone',
      },
      {
        src: '/projetos/isafe-assistencia/inicio-mobile.webp',
        alt: 'Abertura da assistência técnica no celular',
        caption: 'Pedido de avaliação no celular',
      },
      {
        src: '/projetos/isafe-assistencia/relato-mobile.webp',
        alt: 'Opções de sintomas do aparelho na tela do celular',
        caption: 'Seleção de sintomas no celular',
      },
    ],
    note: 'Prévia local com relato de exemplo. A equipe técnica faz o diagnóstico e prepara o orçamento.',
  },
];
