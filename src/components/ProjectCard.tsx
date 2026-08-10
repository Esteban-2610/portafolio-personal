import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import './ProjectCard.css';

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cover = project.media[0];
  return (
    <Link
      to={`/proyectos/${project.id}`}
      className="p-card"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div className="p-card__media">
        <img src={cover.src} alt={cover.alt} loading="lazy" />
        <span className="p-card__year mono-tag">{project.year}</span>
      </div>
      <div className="p-card__body">
        <p className="p-card__category mono-tag">{project.category}</p>
        <h3 className="p-card__title">{project.title}</h3>
        <p className="p-card__tagline">{project.tagline}</p>
        <ul className="p-card__tags">
          {project.tags.slice(0, 3).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
