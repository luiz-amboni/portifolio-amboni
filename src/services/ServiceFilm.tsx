import { useEffect, useState, type CSSProperties } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
  Pause,
  Play,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { projectBySlug } from '../data/projects';
import { useStoryboard } from '../identity/useStoryboard';
import { useSwipe } from '../identity/useSwipe';
import { CrmShot, ShopShot } from './SalesShots';
import { SyncShot, ReadShot } from './DataShots';
import { DesignShot } from './DesignShot';
import { SecurityShot } from './SecurityShot';
import { ProductShot } from './ProductShot';
import type { Service } from './services';
import './film.css';

const reels = {
  'isafe-crm': {
    topic: 'Pós-venda',
    glow: '#0d635c',
    Shot: CrmShot,
    steps: [
      [
        'Compra',
        'Ana comprou uma JBL',
        'O Bling registra a venda. Os dados chegam ao CRM, o painel que criei para acompanhar cada cliente.',
      ],
      [
        'Agenda',
        'Quando falar com Ana?',
        'O CRM reconhece a caixa de som e agenda uma mensagem para 13 de março, três dias após a compra.',
      ],
      [
        'WhatsApp',
        'Ana precisa de ajuda',
        'Pelo WhatsApp, a loja pergunta se deu tudo certo. Ana conta que a caixa não aparece no Bluetooth.',
      ],
      [
        'Equipe',
        'Tudo na mesma tela',
        'A equipe vê a resposta e o modelo da JBL no mesmo painel. Ana não precisa explicar tudo de novo.',
      ],
    ],
  },
  'isafe-checkout': {
    topic: 'Checkout',
    glow: '#544288',
    Shot: ShopShot,
    steps: [
      [
        'Carrinho',
        'Uma câmera no carrinho',
        'A cliente escolhe a Instax roxa. A loja confere o estoque antes de cobrar.',
      ],
      [
        'Frete',
        'Vale a pena antecipar?',
        'Por mais R$ 16, a câmera chega em dois dias úteis em vez de cinco. A cliente escolhe a entrega expressa.',
      ],
      [
        'Pix',
        'Pagamento por Pix',
        'A cliente paga R$ 627 com o frete. O Mercado Pago confirma o Pix e avisa a loja.',
      ],
      [
        'Pedido',
        'Hora de separar o pedido',
        'Na Shopify, a equipe vê que a câmera é roxa, a entrega é expressa e o pedido já está pago.',
      ],
    ],
  },
  'vear-b2g': {
    topic: 'Nota fiscal',
    glow: '#145c5a',
    Shot: SyncShot,
    steps: [
      [
        'Emissão',
        'Uma nota, dois sistemas',
        'A equipe emite a nota 104 no Bling. O painel de gestão aguarda os dados da venda.',
      ],
      [
        'Envio',
        'Envio automático',
        'Conectei os dois sistemas. Assim que a nota sai, o Bling envia o número, a data e o valor ao painel.',
      ],
      [
        'Painel',
        'R$ 840 no painel',
        'A equipe já vê a nota 104 no painel sem digitar os dados de novo.',
      ],
      [
        'Reenvio',
        'A mesma nota chegou de novo',
        'O painel reconhece a nota 104 e ignora a cópia. O total continua em R$ 840.',
      ],
    ],
  },
  horus: {
    topic: 'Edital',
    glow: '#3d477c',
    Shot: ReadShot,
    steps: [
      [
        'Edital',
        'Qual notebook oferecer?',
        'Para montar a proposta, a equipe precisa descobrir quais modelos atendem ao edital.',
      ],
      [
        'Leitura',
        'A IA encontra o trecho',
        'O sistema destaca o que o edital exige. São pelo menos 16 GB de memória e 512 GB de armazenamento.',
      ],
      [
        'Catálogo',
        'Faltam 8 GB de memória',
        'O notebook tem os 512 GB de armazenamento pedidos, mas só 8 dos 16 GB de memória.',
      ],
      [
        'Revisão',
        'A equipe decide',
        'Com a diferença destacada, a equipe confere o edital e pode procurar outro modelo antes de enviar a proposta.',
      ],
    ],
  },
  'isafe-b2b': {
    topic: 'Gravação 3D',
    glow: '#4a5629',
    Shot: ProductShot,
    steps: [
      [
        'Produto',
        'Sua marca na tampa',
        'Criei uma prévia em 3D para você ver como ficaria o notebook da sua empresa.',
      ],
      [
        'Nome',
        'Primeiro, o nome',
        'O vendedor digita “Amboni” e a prévia mostra como o nome vai ficar na tampa.',
      ],
      [
        'Gravação',
        'A gravação em 3D',
        'A simulação mostra onde as letras vão ficar. Ainda dá tempo de mudar o tamanho ou a posição.',
      ],
      [
        'Resultado',
        'Confira de perto',
        'O cliente pode girar o notebook e conferir a gravação de perto antes de aprovar o pedido.',
      ],
    ],
  },
  'amboni-ui': {
    topic: 'Contraste',
    glow: '#16445c',
    Shot: DesignShot,
    steps: [
      [
        'Botão',
        'Onde eu salvo?',
        'Com letras brancas sobre azul-claro, era difícil ler “Salvar alterações” na tela de atendimento.',
      ],
      [
        'Contraste',
        'Pouco contraste',
        'Medi a diferença entre o texto e o fundo. O contraste ficou em 2,91:1, abaixo dos 4,5:1 indicados para esse texto.',
      ],
      [
        'Ajuste',
        'Um azul mais escuro',
        'Mantive as letras brancas e escureci o fundo. O contraste subiu para 6,10:1 e o texto ficou mais fácil de ler.',
      ],
      [
        'Telas',
        'Em qualquer tela',
        'A correção vale para o celular e o computador. Um teste avisa se outra mudança de cor dificultar a leitura.',
      ],
    ],
  },
  seguranca: {
    topic: 'Acesso',
    glow: '#234e7b',
    Shot: SecurityShot,
    steps: [
      [
        'Acesso',
        'Quem está entrando?',
        'Além da senha, a loja pede uma confirmação no celular do atendente.',
      ],
      [
        'Permissões',
        'Cada função tem limites',
        'O atendente pode consultar pedidos. Só o gestor pode alterar a conta que recebe as vendas.',
      ],
      [
        'Bloqueio',
        'A troca é bloqueada',
        'O atendente tenta mudar os dados bancários. O sistema confere a permissão e mantém a conta original.',
      ],
      [
        'Alerta',
        'O gestor fica sabendo',
        'Um alerta mostra quem tentou alterar a conta, o horário e o que o sistema bloqueou.',
      ],
    ],
  },
} as const;
const duration = 5000;

export default function ServiceFilm({
  service,
  detailed,
  selectNext,
}: {
  service: Service;
  detailed: boolean;
  selectNext: (d: 1 | -1) => void;
}) {
  const { topic, steps, Shot, glow } = reels[service.example];
  const project = projectBySlug(service.example);
  const Heading = detailed ? 'h2' : 'h3';
  const [nativeFull, setNativeFull] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const full = nativeFull || expanded;
  const { stage, meter, step, playing, paused, seek, toggle } = useStoryboard(steps.length, duration, true);
  const swipe = useSwipe(selectNext);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const update = () => setNativeFull(document.fullscreenElement === stage.current);
    document.addEventListener('fullscreenchange', update);
    return () => document.removeEventListener('fullscreenchange', update);
  }, [stage]);
  // Browsers may advertise fullscreen and still deny the request. Expand the
  // existing stage in place to preserve playback and the current chapter.
  useEffect(() => {
    if (!expanded) return;
    const muted: HTMLElement[] = [];
    let node: HTMLElement | null = stage.current;
    while (node && node !== document.body && node.parentElement) {
      for (const sibling of Array.from(node.parentElement.children)) {
        if (sibling instanceof HTMLElement && sibling !== node && !sibling.inert) {
          muted.push(sibling);
          sibling.inert = true;
        }
      }
      node = node.parentElement;
    }
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', close);
    return () => {
      window.removeEventListener('keydown', close);
      muted.forEach((el) => {
        el.inert = false;
      });
    };
  }, [expanded, stage]);
  const go = (index: number) => {
    setStill(paused);
    if (index === step) {
      stage.current
        ?.querySelector('.story-art')
        ?.getAnimations({ subtree: true })
        .forEach((a) => {
          if (a instanceof CSSAnimation) a.currentTime = 0;
        });
    }
    seek(index);
  };
  const toggleSize = () => {
    if (expanded) setExpanded(false);
    else if (document.fullscreenElement) void document.exitFullscreen();
    else if (document.fullscreenEnabled && stage.current?.requestFullscreen)
      void stage.current.requestFullscreen().catch(() => setExpanded(true));
    else setExpanded(true);
  };
  return (
    <div
      ref={stage}
      className="service-film"
      data-expanded={expanded}
      data-play={playing}
      data-still={still}
      style={{ '--glow': glow } as CSSProperties}
      role={expanded ? 'dialog' : 'group'}
      aria-modal={expanded || undefined}
      aria-label={service.title}
    >
      <div className="story-pane">
        <div className="story-notes" {...swipe}>
          <div className="story-slate">
            {topic} <span>Simulação</span>
          </div>
          <div className="story-sub" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
            {steps.map((cut, i) => (
              <div key={cut[0]} aria-hidden={i !== step}>
                <Heading>{cut[1]}</Heading>
                <p>{cut[2]}</p>
              </div>
            ))}
          </div>
          {project ? (
            <Link
              className="service-project"
              to={'/projetos#' + project.slug}
              state={{ openedFromGrid: true }}
              aria-haspopup="dialog"
            >
              Ver projeto <ArrowUpRight aria-hidden="true" />
            </Link>
          ) : (
            <Link className="service-project" to="/?servico=seguranca#contato">
              <span className="story-contact-full">Falar sobre segurança</span>
              <span className="story-contact-compact">Contato</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          )}
        </div>
        <div aria-hidden="true" className="story-art" {...swipe}>
          <Shot step={step} />
        </div>
      </div>
      <div className="story-console">
        <button
          className="story-power"
          type="button"
          onClick={() => {
            setStill(false);
            toggle();
          }}
          aria-label={paused ? 'Reproduzir demonstração' : 'Pausar demonstração'}
        >
          {paused ? <Play /> : <Pause />}
        </button>
        <div className="story-cuts" role="group" aria-label="Etapas da demonstração">
          <button
            type="button"
            className="story-back"
            aria-label="Etapa anterior"
            onClick={() => go((step + steps.length - 1) % steps.length)}
          >
            <ChevronLeft />
          </button>
          <div className="story-picker">
            <span aria-hidden="true" className="story-current">
              <span>
                {step + 1} de {steps.length}
              </span>
              <span key={step}>{steps[step][0]}</span>
              <ChevronDown size={15} />
            </span>
            <select aria-label="Ir para a etapa" value={step} onChange={(e) => go(Number(e.target.value))}>
              {steps.map((scene, i) => (
                <option key={scene[0]} value={i}>
                  {i + 1} de {steps.length} · {scene[0]}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            className="story-next"
            aria-label="Próxima etapa"
            onClick={() => go((step + 1) % steps.length)}
          >
            <ChevronRight />
          </button>
          <span ref={meter} className="story-clock" aria-hidden="true" />
        </div>
        <button
          type="button"
          className="story-expand"
          aria-label={full ? 'Sair da tela cheia' : 'Tela cheia'}
          onClick={toggleSize}
        >
          {full ? <Minimize /> : <Maximize />}
        </button>
      </div>
    </div>
  );
}
