import {
  Box,
  Cable,
  PanelsTopLeft,
  PenTool,
  ScanText,
  ShieldCheck,
  ShoppingBag,
  type LucideIcon,
} from 'lucide-react';

export interface Service {
  label: string;
  icon: LucideIcon;
  title: string;
  description: string;
  scope: string;
  example: 'isafe-crm' | 'isafe-checkout' | 'vear-b2g' | 'horus' | 'isafe-b2b' | 'amboni-ui' | 'seguranca';
}

export const services: Service[] = [
  {
    label: 'Sistemas',
    icon: PanelsTopLeft,
    title: 'Sistemas sob medida',
    description:
      'Criei um painel que reúne a compra, a conversa no WhatsApp e a data do próximo contato.',
    scope:
      'Acompanho a rotina de quem vai usar o sistema. Juntos, decidimos quais tarefas automatizar e quais precisam da atenção de uma pessoa.',
    example: 'isafe-crm',
  },
  {
    label: 'Lojas',
    icon: ShoppingBag,
    title: 'Lojas virtuais',
    description:
      'Desenvolvo a loja da vitrine ao pagamento. O cliente compara prazos e vê o total com frete antes de pagar.',
    scope:
      'Conecto o carrinho ao estoque e aos pagamentos por Pix e cartão. Também preparo uma conferência para localizar compras pagas que ainda não aparecem na loja.',
    example: 'isafe-checkout',
  },
  {
    label: 'Integrações',
    icon: Cable,
    title: 'Sistemas conectados',
    description:
      'Conecto as ferramentas da equipe. A nota emitida no sistema de vendas já aparece no painel de gestão.',
    scope:
      'Defino com a equipe quais dados precisam acompanhar cada registro. Se algum deles faltar, o sistema sinaliza a pendência para conferência.',
    example: 'vear-b2g',
  },
  {
    label: 'Leitura com IA',
    icon: ScanText,
    title: 'Análise de documentos',
    description:
      'Uso inteligência artificial para comparar um edital com o catálogo e indicar o que precisa de revisão.',
    scope:
      'Quem prepara a proposta pode conferir o trecho original, revisar as diferenças e decidir o que oferecer ao cliente.',
    example: 'horus',
  },
  {
    label: 'Sites e 3D',
    icon: Box,
    title: 'Produtos em 3D',
    description:
      'Crio sites e apresentações onde o cliente pode girar o produto e testar a gravação do nome da empresa.',
    scope:
      'Adapto a apresentação para as reuniões de venda. O vendedor consegue mostrar o notebook e testar a gravação até sem internet.',
    example: 'isafe-b2b',
  },
  {
    label: 'Design',
    icon: PenTool,
    title: 'Design de telas',
    description:
      'Desenho botões, menus e campos que a equipe pode atualizar de uma só vez no celular e no computador.',
    scope:
      'Crio versões claras e escuras e testo o contraste entre texto e fundo. Se a equipe alterar uma cor, um teste avisa quando a leitura pode ficar difícil.',
    example: 'amboni-ui',
  },
  {
    label: 'Segurança',
    icon: ShieldCheck,
    title: 'Segurança digital básica e avançada',
    description:
      'Protejo sites, lojas e sistemas. Começo pelas contas da equipe, pelas permissões de cada pessoa e pelas cópias de segurança.',
    scope:
      'Para operações mais sensíveis, implemento controles de acesso por função, registros de atividade e alertas para que a equipe possa investigar tentativas de alteração.',
    example: 'seguranca',
  },
];
