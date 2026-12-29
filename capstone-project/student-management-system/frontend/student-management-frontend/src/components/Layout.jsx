import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { isDemo } from '../services/api';

const LINKS = [
  ['/', 'Dashboard'], ['/students', 'Students'], ['/faculty', 'Faculty'],
  ['/courses', 'Courses'], ['/attendance', 'Attendance'], ['/results', 'Results'],
  ['/notifications', 'Notifications'],
];
export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const onLogout = () => { logout(); navigate('/login'); };
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">Student<br />Management<br />System</div>
        <nav>
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => isActive ? 'nav active' : 'nav'}>{label}</NavLink>
          ))}
        </nav>
        <div className="side-foot">
          <div>{user?.username} <span className="badge">{user?.role}</span></div>
          <button className="btn ghost" onClick={onLogout}>Log out</button>
        </div>
      </aside>
      <main className="main">
        {isDemo() && <div className="demo-banner">Demo Mode — backend unreachable, showing seeded local data. Start the backend and log in again for live data.</div>}
        <Outlet />
      </main>
    </div>
  );
}
