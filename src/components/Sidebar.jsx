import { navConfig } from '../data/navConfig';

export default function Sidebar({ role, activePage, onNavigate, onLogout, open }) {
  const items = navConfig[role];

  return (
    <aside className={`sidebar${open ? ' open' : ''}`}>
      <div className="brand">
        <div className="ring">M</div>
        <div>
          <strong>CINEC</strong>
          <small>{role === 'admin' ? 'ADMIN CONSOLE' : 'STUDENT PORTAL'}</small>
        </div>
      </div>

      <ul>
        {items.map((item) => (
          <li
            key={item.id}
            className={`nav-item${activePage === item.id ? ' active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="icon">{item.icon}</span>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      <div className="sidebar-footer">
        <div className="logout-btn" onClick={onLogout}>
          <span>&#8592;</span> Logout
        </div>
      </div>
    </aside>
  );
}
