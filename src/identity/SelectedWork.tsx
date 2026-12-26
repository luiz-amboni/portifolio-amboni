import { useLayoutEffect, useRef, type KeyboardEvent, type PointerEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { projectBySlug, projects, type Project } from '../data/projects';
import './selected.css';

// Use the same captures, project status and chapter links as the catalogue.
// Each crop is composed for the product it describes.
const lineup = [
  ['guto-imoveis', 'Quem procura um imóvel pode simular as parcelas na própria ficha.'],
  ['influ-gym', 'Quem indica um aluno acompanha a matrícula e a comissão pelo celular.'],
  ['isafe-crm', 'A equipe vê a compra e a conversa com o cliente no mesmo painel.'],
  ['place-lounge', 'Da escolha da festa à leitura do ingresso na entrada, com pagamento simulado.'],
  ['crm-juridico', 'O escritório confere quais dias entraram na contagem de cada prazo.'],
  ['isafe-techstore', 'A equipe troca as campanhas sem precisar refazer a loja.'],
].flatMap(([slug, summary]) => {
  const project = projectBySlug(slug);
  return project?.images?.length ? [{ ...project, summary }] : [];
});

let departure = { key: '', anchor: '' };

function Artwork({ project }: { project: Project }) {
  const shot = (i: number, style: string, second?: number) => (
    <span className={style}>
      <img src={project.images[i].src} alt="" decoding="async" draggable="false" loading="lazy" />
      {second !== undefined && (
        <img
          src={project.images[second].src}
          alt=""
          decoding="async"
          draggable="false"
          loading="lazy"
          className="print-b"
        />
      )}
    </span>
  );
  switch (project.slug) {
    case 'guto-imoveis':
      return (
        <>
          {shot(0, 'print-wall')}
          {shot(0, 'print-window', 3)}
          {shot(4, 'print-handset')}
        </>
      );
    case 'influ-gym':
      return (
        <>
          {shot(4, 'print-handset left-hand')}
          {shot(5, 'print-handset right-hand')}
          {shot(3, 'print-handset centre-hand')}
        </>
      );
    case 'isafe-crm':
      return (
        <>
          <svg className="print-graph" fill="none" viewBox="0 0 480 350" preserveAspectRatio="none">
            {Array.from({ length: 24 }, (_, i) => (
              <path
                key={i}
                stroke="currentColor"
                strokeOpacity={i === 0 ? 0.95 : 0.23}
                strokeWidth={i === 0 ? 1.7 : 0.7}
                d={`M-22 ${86 + i * 5} Q67 ${-26 + i * 6} 148 ${96 + i * 5} T287 ${111 + i * 5} T510 ${125 + i * 5}`}
              />
            ))}
          </svg>
          {shot(0, 'print-window', 1)}
          {shot(2, 'print-inset')}
        </>
      );
    case 'place-lounge':
      return (
        <>
          {shot(3, 'print-wall')}
          {shot(0, 'print-window', 1)}
          <span className="print-ticket">
            {shot(2, 'ticket-image')}
            <span className="ticket-stub">
              <b>Place Lounge</b>
              <i />
            </span>
          </span>
        </>
      );
    case 'crm-juridico':
      return (
        <>
          {shot(2, 'print-document')}
          {shot(0, 'print-window', 3)}
          {shot(4, 'print-handset')}
        </>
      );
    default:
      return (
        <>
          {shot(0, 'print-wall')}
          {shot(0, 'print-window')}
          {shot(1, 'print-handset')}
        </>
      );
  }
}

function tilt(event: PointerEvent<HTMLSpanElement>) {
  if (event.pointerType !== 'mouse') return;
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  target.style.setProperty('--dx', ((event.clientX - rect.x) / rect.width - 0.5).toFixed(3));
  target.style.setProperty('--dy', ((event.clientY - rect.y) / rect.height - 0.5).toFixed(3));
}

export default function SelectedWork() {
  const { key } = useLocation();
  const gallery = useRef<HTMLUListElement>(null);
  const remember = (anchor: string) => {
    departure = { key, anchor };
  };
  useLayoutEffect(() => {
    if (departure.key !== key || !departure.anchor) return;
    document.getElementById(departure.anchor)?.focus({ preventScroll: true });
    departure.anchor = '';
  }, [key]);

  const navigate = (event: KeyboardEvent<HTMLAnchorElement>, i: number) => {
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    const pieces = gallery.current?.querySelectorAll<HTMLAnchorElement>('.folio-open');
    if (!pieces) return;
    const columns = pieces[0].offsetTop === pieces[1].offsetTop ? 2 : 1;
    const next = {
      ArrowRight: i + 1,
      ArrowLeft: i - 1,
      ArrowDown: i + columns,
      ArrowUp: i - columns,
      Home: 0,
      End: pieces.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = pieces[(next + pieces.length) % pieces.length];
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'nearest' });
  };
  return (
    <section className="folio" id="projetos" aria-labelledby="folio-heading">
      <div className="shell">
        <div className="folio-head">
          <h2 id="folio-heading">
            Trabalhos selecionados<span>.</span>
          </h2>
          <Link
            id="folio-catalog"
            to="/projetos"
            className="folio-more"
            onClick={() => remember('folio-catalog')}
          >
            Ver todos os {projects.length} projetos <ArrowRight size={18} />
          </Link>
        </div>
        <ul ref={gallery} className="folio-list" aria-label="Projetos em destaque">
          {lineup.map((project, i) => {
            const target = '/projetos#' + project.slug;
            const anchor = 'folio-' + project.slug;
            return (
              <li key={project.slug} className="folio-piece" data-piece={project.slug} data-reveal>
                <Link
                  id={anchor}
                  className="folio-open"
                  state={{ openedFromGrid: true }}
                  to={target}
                  aria-haspopup="dialog"
                  onClick={() => remember(anchor)}
                  onKeyDown={(e) => navigate(e, i)}
                >
                  <span
                    className="folio-art"
                    aria-hidden="true"
                    onPointerMove={tilt}
                    onPointerLeave={(e) => {
                      e.currentTarget.style.removeProperty('--dx');
                      e.currentTarget.style.removeProperty('--dy');
                    }}
                  >
                    <span className="print-set">
                      <Artwork project={project} />
                    </span>
                    <span className="print-gloss" />
                  </span>
                  <span className="folio-caption">
                    <span className="folio-meta">
                      {project.category}
                      {project.status === 'prototipo' && <em>Protótipo</em>}
                    </span>
                    <strong>{project.name}</strong>
                    <span className="folio-jump">
                      <ArrowUpRight aria-hidden="true" strokeWidth={1.65} />
                    </span>
                  </span>
                  <span className="folio-summary">{project.summary}</span>
                </Link>
                <div className="folio-chapters" role="group" aria-label={'Etapas de ' + project.name}>
                  {project.steps.map((step, j) => {
                    const id = anchor + '-' + j;
                    return (
                      <Link
                        to={target}
                        state={{ openedFromGrid: true, stepIndex: j }}
                        id={id}
                        key={id}
                        aria-label={step.label + ' · ' + step.title + ' · ' + project.name}
                        aria-haspopup="dialog"
                        onClick={() => remember(id)}
                      >
                        {j > 0 && <ArrowRight size={13} aria-hidden="true" />}
                        <span>{step.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
