import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', role: 'STUDENT' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = async (ev) => {
    ev.preventDefault(); setBusy(true); setError('');
    try { await register(form); navigate('/'); }
    catch (e) { setError(e.message); }
    finally { setBusy(false); }
  };
  return (
    <div className="auth-wrap">
      <form className="card auth-card" onSubmit={submit}>
        <h1>Create account</h1>
        {error && <div className="alert error">{error}</div>}
        <label>Username<input required value={form.username} onChange={set('username')} /></label>
        <label>Email<input required type="email" value={form.email} onChange={set('email')} /></label>
        <label>Password<input required type="password" minLength={6} value={form.password} onChange={set('password')} /></label>
        <label>Role
          <select value={form.role} onChange={set('role')}>
            <option>STUDENT</option><option>FACULTY</option><option>ADMIN</option>
          </select>
        </label>
        <button className="btn primary block" disabled={busy}>{busy ? 'Creating...' : 'Register'}</button>
        <p className="small">Already registered? <Link to="/login">Log in</Link></p>
      </form>
    </div>
  );
}
