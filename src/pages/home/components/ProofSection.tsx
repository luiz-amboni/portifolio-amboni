import { ArrowUpRight } from 'lucide-react';
import { projects, type ProjectLink } from '../../../data/projects';
import './proof.css';

const descriptions: Record<string, string> = {
  'isafe-techstore': 'Loja Shopify com checkout próprio, Pix e cartão.',
  'vear-b2g': 'Portal de consulta de atas de licitação.',
  'amboni-ui': 'Biblioteca de componentes React com exemplos interativos.',
  'dra-laura-folchini': 'Site de dermatologia com agendamento pelo WhatsApp.',
};

const linkLabels: Record<ProjectLink['kind'], string> = {
  site: 'Visitar site',
  docs: 'Documentação',
  npm: 'npm',
  repo: 'GitHub',
};

// A loja e o checkout da iSafe compartilham o mesmo endereço.
const destinations = new Set<string>();
const entries = projects.flatMap(project => {
  if (project.status !== 'producao') return [];
  const links = project.links?.filter(({ url }) => {
    if (destinations.has(url)) return false;
    destinations.add(url);
    return true;
  });
  return links?.length ? [{ project, links }] : [];
});

export default function ProofSection() {
  return (
    <ul className="proof-directory" aria-label="Sites, documentação e código">
      {entries.map(({ project, links }, index) => (
        <li key={project.slug}>
          <span className="proof-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          {project.images?.[0] && (
            <img src={project.images[0].src} width="168" height="105" alt="" decoding="async" />
          )}
          <div className="proof-description">
            <h2>{project.name}</h2>
            <p>{descriptions[project.slug] ?? project.tagline}</p>
          </div>
          <div className="proof-links">
            {links.map(({ kind, url }) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${linkLabels[kind]} · ${project.name} (nova aba)`}
              >
                {linkLabels[kind]} <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
