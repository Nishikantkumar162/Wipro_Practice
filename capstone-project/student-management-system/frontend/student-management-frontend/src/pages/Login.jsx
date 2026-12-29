import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, demoLogin } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (ev) => {
    ev.preventDefault(); setBusy(true); setError('');
    try { await login(username, password); navigate('/'); }
    catch (e) { setError(e.message); }
    finally { setBusy(false); }
  };
  return (
    <div className="auth-wrap">
      <form className="card auth-card" onSubmit={submit}>
        <h1>Student Management System</h1>
        <p className="muted">Sign in to manage students, courses, attendance and results.</p>
        {error && <div className="alert error">{error}</div>}
        <label>Username<input required value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" /></label>
        <label>Password<input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /></label>
        <button className="btn primary block" disabled={busy}>{busy ? 'Signing in...' : 'Log in'}</button>
        <button type="button" className="btn block" onClick={() => { demoLogin(); navigate('/'); }}>
          Continue in Demo Mode
        </button>
        <p className="muted small">Demo accounts: admin/admin123 · faculty/faculty123 · student/student123</p>
        <p className="small">New here? <Link to="/register">Create an account</Link></p>
      </form>
    </div>
  );
}
