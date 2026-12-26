import { LayoutGrid, List, Search, X } from 'lucide-react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { projects, projectBySlug, STATUS_LABEL } from '../../data/projects';
import ProjectGrid from '../../work/ProjectGrid';
import ProjectDialog from '../../work/ProjectDialog';

// Accept folder names and commercial names, with or without accents.
function normalize(value: string) {
  return value
    .normalize('NFD')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}
const indexText = new Map(
  projects.map((item) => [
    item.slug,
    normalize([item.name, item.slug, item.category, item.tagline, ...item.stack].join(' ')),
  ]),
);

const statusTitles: Record<string, string> = {
  todos: 'Todos',
  entregue: 'Entregues',
  interno: 'Internos',
  prototipo: 'Protótipos',
};
const filters = ['todos', ...Object.keys(STATUS_LABEL)]
  .map((key) => ({
    key,
    label: statusTitles[key] ?? STATUS_LABEL[key],
    items: key === 'todos' ? projects : projects.filter((p) => p.status === key),
  }))
  .filter((f) => f.items.length);

export default function ProjetosPage() {
  const { hash, state, search } = useLocation();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const active = filters.find((f) => f.key === params.get('status')) ?? filters[0];
  const list = params.get('vista') === 'lista';
  const project = projectBySlug(hash.slice(1));
  const query = params.get('busca') ?? '';
  const words = query.split(/\s+/).map(normalize).filter(Boolean);
  const results = active.items.filter((item) =>
    words.every((word) => indexText.get(item.slug)?.includes(word)),
  );
  const pool = results.includes(project) ? results : projects;
  const index = pool.indexOf(project);

  function changeOption(key: string, value?: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  }

  function close() {
    if (state?.openedFromGrid) navigate(-1);
    else navigate({ pathname: '/projetos', search }, { replace: true });
  }

  return (
    <section className="work-index work-archive" aria-labelledby="work-heading">
      <div className="shell">
        <p className="work-kicker">Portfólio</p>
        <div className="work-head">
          <h1 id="work-heading">
            Projetos<sup>({projects.length})</sup>
          </h1>
          <button
            type="button"
            className="work-view"
            onClick={() => changeOption('vista', list ? undefined : 'lista')}
          >
            {list ? <LayoutGrid size={19} aria-hidden="true" /> : <List size={21} aria-hidden="true" />}
            {list ? 'Ver em grade' : 'Ver em lista'}
          </button>
        </div>
        <div className="work-filters" role="group" aria-label="Filtrar por situação">
          {filters.map(({ key, label, items }) => (
            <button
              key={key}
              type="button"
              onClick={() => changeOption('status', key === 'todos' ? undefined : key)}
              aria-pressed={active.key === key}
            >
              {label} <sup>{items.length}</sup>
            </button>
          ))}
        </div>
        <div className="work-search">
          <label>
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              aria-label="Buscar projetos"
              placeholder="Nome, área ou tecnologia"
              value={query}
              maxLength={96}
              onChange={(event) => changeOption('busca', event.target.value)}
            />
          </label>
          {query && (
            <button type="button" aria-label="Limpar busca" onClick={() => changeOption('busca')}>
              <X size={17} />
            </button>
          )}
          <span role="status">
            {results.length} {results.length === 1 ? 'projeto' : 'projetos'}
          </span>
        </div>
        {results.length ? (
          <ProjectGrid items={results} list={list} />
        ) : (
          <div className="work-empty">
            <p>Nenhum projeto encontrado com esses filtros.</p>
            <button
              type="button"
              onClick={() => setParams(list ? { vista: 'lista' } : {}, { replace: true })}
            >
              Ver todos os projetos
            </button>
          </div>
        )}
      </div>
      {project && (
        <ProjectDialog
          key={project.slug}
          project={project}
          next={pool.length > 1 ? pool[(index + 1) % pool.length] : undefined}
          onClose={close}
        />
      )}
    </section>
  );
}
