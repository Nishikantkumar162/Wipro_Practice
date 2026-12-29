import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
export default function Header() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  const link = ({ isActive }) => isActive ? 'nav active' : 'nav';
  return (<header className="header"><span className="brand">🎓 StudentApp</span><nav>
    <NavLink className={link} to="/">Home</NavLink>
    <NavLink className={link} to="/students">Students</NavLink>
    <NavLink className={link} to="/courses">Courses</NavLink>
    <NavLink className={link} to="/exercises">Exercises</NavLink>
    <NavLink className={link} to="/register">Register</NavLink>
    <NavLink className={link} to="/backend">Backend CRUD</NavLink>
    <NavLink className={link} to="/dashboard">Dashboard</NavLink>
    <NavLink className={link} to="/about">About</NavLink>
    {user ? <button onClick={() => { logout(); navigate('/login'); }}>Logout ({user})</button>
          : <NavLink className={link} to="/login">Login</NavLink>}
  </nav></header>);
}
