import { Link, Navigate, useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import Carousel from '../components/Carousel';
import Tabs from '../components/Tabs';
import './ProjectDetail.css';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) return <Navigate to="/proyectos" replace />;

  const tabItems = [
    {
      id: 'overview',
      label: 'Resumen',
      content: (
        <div className="pd-panel">
          <p>{project.overview}</p>
          <p className="pd-role"><strong>Rol:</strong> {project.role}</p>
        </div>
      ),
    },
    {
      id: 'stack',
      label: 'Stack técnico',
      content: (
        <ul className="pd-stack">
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      ),
    },
    {
      id: 'code',
      label: 'Código',
      content: (
        <div className="pd-code">
          <p className="pd-code__label mono-tag">{project.code.label}</p>
          <pre><code>{project.code.snippet}</code></pre>
        </div>
      ),
    },
    {
      id: 'results',
      label: 'Resultados',
      content: (
        <ul className="pd-results">
          {project.results.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <div className="container pd">
      <Link to="/proyectos" className="pd-back mono-tag">← volver a proyectos</Link>

      <p className="mono-tag pd-category">{project.category} · {project.year}</p>
      <h1 className="pd-title">{project.title}</h1>
      <p className="pd-tagline">{project.tagline}</p>

      <div className="pd-layout">
        <Carousel media={project.media} />

        <div className="pd-tags">
          {project.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>

      <Tabs items={tabItems} />
    </div>
  );
}
