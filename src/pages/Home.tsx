import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import Accordion from '../components/Accordion';
import './Home.css';

const faqItems = [
  {
    id: 'stack',
    question: '¿Qué tecnologías usas con más frecuencia?',
    answer: 'Trabajo principalmente con React y TypeScript en el frontend, Node.js y PostgreSQL/Supabase en el backend, y me interesa particularmente la arquitectura de seguridad en aplicaciones frontend distribuidas (microfrontends).',
  },
  {
    id: 'availability',
    question: '¿Estás disponible para proyectos remotos?',
    answer: 'Sí. Combino trabajo profesional full-stack con la finalización de mi tesis de ingeniería, y estoy abierto a oportunidades remotas de desarrollo full-stack.',
  },
  {
    id: 'thesis',
    question: '¿En qué consiste tu tesis de grado?',
    answer: 'Propone un modelo de aislamiento de seguridad a nivel de componente para aplicaciones microfrontend basadas en React, usando Module Federation, la Proxy API para contención en tiempo de ejecución y un manifiesto de permisos declarativo.',
  },
];

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <div className="home">
      <section className="hero container">
        <p className="mono-tag">// portafolio personal</p>
        <h1 className="hero__title">
          Construyo interfaces sólidas<br />y pienso en su seguridad.
        </h1>
        <p className="hero__desc">
          Desarrollador full-stack enfocado en React, arquitectura de datos y aislamiento
          de seguridad en aplicaciones frontend distribuidas. Actualmente completando
          estudios de Ingeniería en Computación.
        </p>
        <div className="hero__actions">
          <Link to="/proyectos" className="btn btn-solid">Ver proyectos</Link>
          <Link to="/registro" className="btn">Crear cuenta</Link>
        </div>
      </section>

      <section className="container featured">
        <div className="section-head">
          <h2>Proyectos destacados</h2>
          <Link to="/proyectos" className="mono-tag">ver todos →</Link>
        </div>
        <div className="featured__grid">
          {featured.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </section>

      <section className="container faq">
        <div className="section-head">
          <h2>Preguntas frecuentes</h2>
        </div>
        <Accordion items={faqItems} />
      </section>
    </div>
  );
}
