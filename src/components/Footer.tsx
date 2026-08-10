import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__logo">
            <span className="nav__bracket">{'<'}</span>Esteban<span className="nav__bracket">{' />'}</span>
          </p>
          <p className="footer__tag mono-tag">Full-stack dev · Ingeniería en Computación</p>
        </div>

        <ul className="footer__links">
          <li><a href="#">GitHub</a></li>
          <li><a href="#">LinkedIn</a></li>
          <li><a href="mailto:hola@example.com">Correo</a></li>
        </ul>

        <p className="footer__note mono-tag">// built with React &amp; TypeScript — {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
