import { navConfig } from '../data/navConfig';

export default function Topbar({ role, activePage, user, onToggleSidebar }) {
  const label = navConfig[role].find((n) => n.id === activePage)?.label ?? '';

  return (
    <div className="topbar">
      <div className="topbar-left">
        <button className="menu-toggle" onClick={onToggleSidebar} aria-label="Toggle navigation">
          &#9776;
        </button>
        <div>
          <div className="eyebrow">{role === 'admin' ? 'ADMIN' : 'STUDENT'} · {String(navConfig[role].findIndex(n=>n.id===activePage)+1).padStart(2,'0')}</div>
          <h2 className="page-heading" style={{ fontSize: 21, marginTop: 2 }}>{label}</h2>
        </div>
      </div>
      <div className="user-chip">
        <div className="who">
          <strong>{user.name}</strong>
          <span>{user.tag}</span>
        </div>
        <div className="avatar">{user.initial}</div>
      </div>
    </div>
  );
}
