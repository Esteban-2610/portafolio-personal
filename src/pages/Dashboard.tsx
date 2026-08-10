import { useAuth } from '../context/AuthContext';
import { SkillsBarChart, StackPieChart, ActivityLineChart } from '../components/Charts';
import { projects } from '../data/projects';
import './Dashboard.css';

export default function Dashboard() {
  const { user } = useAuth();

  const stats = [
    { label: 'Proyectos publicados', value: projects.length },
    { label: 'Tecnologías usadas', value: new Set(projects.flatMap((p) => p.tags)).size },
    { label: 'Años de experiencia', value: 3 },
  ];

  return (
    <div className="container dash">
      <p className="mono-tag">// sesión activa: {user?.email}</p>
      <h1 className="dash__title">Hola, {user?.name.split(' ')[0]} 👋</h1>
      <p className="dash__desc">Resumen de actividad y estadísticas del portafolio.</p>

      <div className="dash__stats">
        {stats.map((s) => (
          <div key={s.label} className="dash__stat">
            <span className="dash__stat-value">{s.value}</span>
            <span className="dash__stat-label mono-tag">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="dash__grid">
        <SkillsBarChart />
        <StackPieChart />
        <div className="dash__wide"><ActivityLineChart /></div>
      </div>
    </div>
  );
}
