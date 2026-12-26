# Luiz Amboni · Portfólio

Portfólio de desenvolvimento full stack e design de produto em Criciúma. A página inicial apresenta prévias dos trabalhos, a simulação de uma loja real e exemplos interativos dos serviços. A [identidade visual](IDENTIDADE.md) explica as escolhas de composição, cor e movimento.

O catálogo reúne **21 trabalhos**. São 6 em produção, 3 entregues, 2 de uso interno e 10 protótipos. Cada ficha tem três etapas, uma decisão de projeto e uma galeria. A situação descreve o trabalho apresentado, inclusive quando a galeria usa dados fictícios.

## Abrir no computador

Com Node.js 22.12 ou superior e npm instalados, abra o terminal na pasta do projeto e execute os dois comandos abaixo.

```bash
npm ci
npm run dev -- --host 127.0.0.1 --port 5190 --strictPort
```

- [Capa padrão](http://127.0.0.1:5190/) com sete trabalhos em sequência e a apresentação de Luiz logo abaixo.
- [Capa com foto](http://127.0.0.1:5190/?capa=foto) com o retrato no cartão de visita da [apresentação](http://127.0.0.1:5190/?capa=foto#luiz).
- [Catálogo completo](http://127.0.0.1:5190/projetos) com pesquisa, filtros e visualização em grade ou lista.

O site funciona sem arquivo de ambiente. Por padrão, o visitante pode abrir o WhatsApp ou o aplicativo de e-mail com o texto preparado. Para habilitar o envio direto pelo Formspree, defina `VITE_FORMSPREE_ENDPOINT` em `.env.local`. Esse arquivo deve ficar fora do repositório. O navegador recebe os valores das variáveis `VITE_`, portanto não use chaves secretas nelas.

## O que conferir

### Capa e destaques

Ao entrar em `/`, as peças da marca LA se juntam na tampa do notebook. Ele gira e abre no iSafe CRM. Para pular, use Escape, toque ou role. Para repetir, use “Rever abertura” no rodapé. Links para seções e a preferência de movimento reduzido dispensam a abertura automática.

A capa exibe duas telas por trabalho durante a reprodução automática. Use as setas, as miniaturas ou o gesto horizontal para selecionar um projeto. A sequência continua automaticamente a partir da escolha. Abra a ficha pela imagem central ou pelo nome do trabalho. Ao voltar, o mesmo projeto reaparece e a sequência continua. Com movimento reduzido, os projetos se alternam sem transições.

Na [apresentação de Luiz](http://127.0.0.1:5190/#luiz), seis pedidos fictícios viram demonstrações de sites em 3D, painéis de vendas, lojas virtuais, automações, leitura com IA e segurança digital. Selecione uma opção ou deslize na tela para mudar de exemplo. A sequência avança automaticamente enquanto está visível e respeita a preferência de movimento reduzido. “Contar minha ideia” abre o formulário do projeto. Abra “Meu cartão” e vire o cartão para abrir o e-mail ou salvar um contato no formato vCard. O arquivo é gerado no navegador com nome, função, e-mail e site.

Em `/#projetos`, a galeria apresenta seis trabalhos. Passe o ponteiro ou use a tecla Tab para ver as etapas de cada projeto. Em telas de toque, as etapas ficam logo abaixo da prévia. Abra uma delas e use Escape para voltar à galeria. A lista de casos desta seção é independente da sequência na capa.

### Da vitrine ao pós-venda

A seção [Na prática](http://127.0.0.1:5190/#na-pratica) apresenta um projeto real de loja virtual que Luiz desenvolveu. A simulação usa dados de exemplo e mostra como a venda chega ao atendimento.

1. **Filme em seis etapas.** Vitrine → Pagamento → Pedido → Bling → CRM → Resposta. As cenas mostram como a informação passa entre os sistemas e como uma resposta pelo WhatsApp volta ao atendimento. Pause a reprodução, percorra as etapas ou abra o projeto relacionado.
2. **Teste em quatro etapas.** Selecione “Simular compra”, escolha um dos três produtos e ajuste a quantidade. Simule Pix ou cartão, confira a embalagem em 3D e experimente recuperar um pagamento aprovado cujo pedido ficou pendente. Em “Pós-venda”, veja como a conversa muda com o item escolhido. Use “Voltar ao filme” para rever a sequência com sua seleção.

Os valores de estoque, os pagamentos, os pedidos e as conversas pertencem apenas ao exemplo. A demonstração não faz cobranças nem envia mensagens.

### Catálogo e demais páginas

- **Projetos** · Em `/projetos`, filtre pela situação e pesquise por nome, área ou tecnologia. Experimente `/projetos?vista=lista&status=prototipo&busca=3d`. Abra `/projetos#isafe-crm`, avance pelas três etapas, amplie uma imagem e volte com Escape. O link copiado usa o domínio atual. Um endereço local só funciona no mesmo computador.
- **Serviços** · Em `/#servicos`, cada aba apresenta uma simulação em quatro cenas de cinco segundos. Use as setas ou o nome da etapa para mudar de cena. É possível pausar e ampliar a demonstração. Em `/?servico=lojas#servicos`, acompanhe a Instax do carrinho ao pedido. Em `/especialidades?servico=lojas`, altere o frete abaixo do filme. Em [Segurança digital](http://127.0.0.1:5190/?servico=seguranca#servicos), acompanhe a confirmação de acesso, as permissões, o bloqueio e o alerta ao gestor. As simulações usam dados de exemplo e não fazem transações. “Como eu trabalho” abre a mesma aba em `/especialidades`.
- **Laboratório** · Em `/lab`, compare o contraste entre cores e explore a escultura. As setas giram a peça e Enter troca a forma. A pausa interrompe a rotação. Há três imagens locais para navegadores sem WebGL 2.
- **Trajetória e currículo** · Em `/#sobre`, acompanhe as cenas de Softplan, Betha, Topedindo e iSafe. A sequência para na iSafe. Use os anos, as setas ou um gesto lateral para escolher uma etapa. Em `/curriculo`, abra a impressão. Para exportar em PDF, escolha A4, escala de 100% e desative os cabeçalhos e rodapés do navegador.
- **Contato** · Em `/#contato`, mova o ponteiro sobre o avião ou use o toque. “Contar sobre o projeto” abre o formulário com cinco opções de assunto. Confira o texto nos canais de contato antes de enviar. Também é possível abrir uma conversa direta ou copiar o e-mail. A página `/politica-privacidade` explica os canais disponíveis.
- **Links públicos** · Em `/prova`, verifique os sites, o código e a documentação. A rota antiga `/depoimentos` redireciona para essa página.

Repita os testes em uma tela estreita e com a preferência de movimento reduzido. Verifique também a navegação por Tab e o retorno do foco após fechar um diálogo.

## Onde editar

| Arquivo ou pasta | Conteúdo |
| --- | --- |
| `src/data/projects.ts` | Tipos, situações, fichas principais e montagem da lista completa |
| `src/data/featuredAdditions.ts` e `src/data/shops.ts` | Casos adicionais e cinco vitrines da iSafe |
| `src/data/otherWork.ts`, `adStudio.ts` e `productDesign.ts` | Trabalhos de design, produção de anúncios e modelagem de produto |
| `src/data/legacyPreviews.ts` e `public/projetos/` | Galerias complementares e arquivos de imagem |
| `src/work/` | Grade, fichas, navegação por etapas e ampliação de imagens |
| `src/identity/Cover.tsx`, `Showreel.tsx`, `LightField.tsx` e `SelectedWork.tsx` | Capa, sequência de prévias e seleção editorial |
| `src/identity/CommerceFilm.tsx` e `CommerceShowcase.tsx` | Filme e teste manual da compra |
| `src/identity/LabPage.tsx` e `src/studio/sculpture.ts` | Contraste e escultura em Three.js |
| `src/services/` | Serviços e demonstrações interativas |
| `src/pages/home/components/` | Trajetória, contato e rodapé |
| `src/pages/resume/` | Experiência, formação e currículo para tela e impressão |
| `src/constants.ts` | Canais de contato e endereço do portfólio |

Ao incluir um trabalho, use um identificador único e confira a situação, a origem dos números, os links e as permissões de exibição. Revise as imagens e use dados fictícios ao reproduzir telas privadas. A sequência da capa usa os índices de duas imagens de cada projeto em `Showreel.tsx`. A seleção da capa, os destaques e o currículo podem ser editados separadamente.

## Verificação

```bash
npm run type-check
npm run lint
npm run build
npm run preview -- --host 127.0.0.1
```

O Vite grava a versão de distribuição em `dist/`. Publique somente o conteúdo dessa pasta. O filtro em `vite.config.ts` deixa as mídias retiradas do catálogo fora da publicação e preserva os originais. As regras em `public/_redirects` e `public/_headers` preparam a entrega na Netlify. Ao acrescentar uma página, atualize as rotas e o mapa do site. A configuração anterior em `vercel.json` continua disponível. Em `src/main.tsx`, links antigos do Readdy com fragmentos levam aos destinos atuais.

A publicação e o apontamento do domínio são etapas separadas. Valide a página inicial, o catálogo, os links antigos e os canais de contato no endereço de teste antes de trocar os registros do domínio. Ao trocar o domínio, confira `src/constants.ts`, `index.html`, `public/sitemap.xml` e `public/robots.txt`.

## Licença

Código sob licença MIT. O conteúdo, as imagens dos projetos e a identidade visual são de uso pessoal e ficam fora da licença.
