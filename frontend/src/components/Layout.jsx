import { Link, NavLink, Outlet } from 'react-router';

const MENU = [
  { to: '/alumni', label: 'Alumni' },
  { to: '/prodi', label: 'Prodi' },
];

export default function Layout() {
  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="brand">Sistem Alumni</Link>
          <nav className="menu">
            {MENU.map((m) => (
              <NavLink key={m.to} to={m.to}>{m.label}</NavLink>
            ))}
          </nav>
        </div>
        <div className="identitas">
          2428240078
        </div>
      </header>
      <main className="konten">
        <Outlet />
      </main>
    </div>
  );
}