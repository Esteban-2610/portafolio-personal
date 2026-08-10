import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/dashboard', label: 'Dashboard' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setOpen(false);
    navigate('/');
  }

  return (
    <header className="nav">
      <div className="container nav__inner">
        <NavLink to="/" className="nav__logo" onClick={() => setOpen(false)}>
          <span className="nav__bracket">{'<'}</span>
          Esteban
          <span className="nav__bracket">{' />'}</span>
        </NavLink>

        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
            >
              {l.label}
            </NavLink>
          ))}

          <div className="nav__auth">
            {user ? (
              <>
                <span className="nav__user mono-tag">// {user.name.split(' ')[0]}</span>
                <button className="btn" onClick={handleLogout}>
                  Salir
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="btn" onClick={() => setOpen(false)}>
                  Iniciar sesión
                </NavLink>
                <NavLink to="/registro" className="btn btn-solid" onClick={() => setOpen(false)}>
                  Registrarse
                </NavLink>
              </>
            )}
          </div>
        </nav>

        <button
          className="nav__toggle"
          aria-label="Abrir menú"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
