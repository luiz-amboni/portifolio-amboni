import { ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { STATUS_LABEL, type Project } from '../data/projects';
import Artwork from './Artwork';
import './work.css';

interface GridProps {
  items: Project[];
  list?: boolean;
}

export default function ProjectGrid({ items, list }: GridProps) {
  const { search } = useLocation();
  return (
    <ul className={list ? 'work-grid work-list' : 'work-grid'}>
      {items.map((project) => (
        <li key={project.slug}>
          <Link
            className="work-item"
            to={{ pathname: '/projetos', search, hash: project.slug }}
            state={{ openedFromGrid: true }}
            aria-haspopup="dialog"
            aria-label={`Ver projeto ${project.name}`}
          >
            <Artwork project={project} />
            <div className="work-caption">
              <h2>{project.name.split(' — ')[0]}</h2>
              <span>
                {project.status === 'prototipo' && <span className="work-prototype">Protótipo · </span>}
                {project.category}
              </span>
            </div>
            {list && <span className="work-row-status">{STATUS_LABEL[project.status]}</span>}
            <ArrowUpRight className="work-arrow" strokeWidth={1.6} aria-hidden="true" />
            {!list && <p className="work-tagline">{project.tagline}</p>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
