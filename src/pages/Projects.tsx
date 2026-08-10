import { useState } from 'react';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import './Projects.css';

const categories = [
  { id: 'all', label: 'Todos' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'fullstack', label: 'Full-stack' },
  { id: 'research', label: 'Investigación' },
] as const;

export default function Projects() {
  const [filter, setFilter] = useState<string>('all');
  const list = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="container projects-page">
      <p className="mono-tag">// evidencias de trabajo</p>
      <h1 className="projects-page__title">Proyectos</h1>
      <p className="projects-page__desc">
        Imágenes, video, código y resultados de cada proyecto personal y profesional.
      </p>

      <div className="projects-page__filters">
        {categories.map((c) => (
          <button
            key={c.id}
            className={`filter-chip ${filter === c.id ? 'is-active' : ''}`}
            onClick={() => setFilter(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="projects-page__grid">
        {list.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </div>
  );
}
