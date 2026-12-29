import { useCallback, useEffect, useState } from 'react';
import { students as demoStudents } from '../data/students.js';
import { validateStudent } from '../components/RegistrationForm.jsx';
// Backend integration: fetch-based CRUD against the Spring Boot API.
// Base URL is configurable via VITE_API_BASE_URL (see .env.example).
const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';
export default function BackendPage() {
  const [list, setList] = useState([]); const [loading, setLoading] = useState(true);
  const [error, setError] = useState(''); const [demoMode, setDemoMode] = useState(false);
  const [query, setQuery] = useState('');
  const [form, setForm] = useState({ name: '', roll: '', email: '', department: 'Computer Science', gender: 'Female', marks: 75 });
  const [editingId, setEditingId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const res = await fetch(`${API_BASE}/students`);
      if (!res.ok) throw new Error(`Server responded ${res.status}`);
      setList(await res.json()); setDemoMode(false);
    } catch (e) {
      // Graceful fallback: clearly-labelled local demo data.
      setDemoMode(true); setList(demoStudents);
      setError(`Backend unreachable at ${API_BASE} (${e.message}). Showing local demo data — changes stay in your browser only.`);
    } finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  async function request(path, options, localUpdate) {
    if (demoMode) { localUpdate(); return; }
    try {
      const res = await fetch(`${API_BASE}${path}`, { headers: { 'Content-Type': 'application/json' }, ...options });
      if (!res.ok) throw new Error(`Server responded ${res.status}`);
      await load();
    } catch (e) { setError(`Request failed: ${e.message}`); }
  }
  const submit = async e => {
    e.preventDefault();
    const errs = validateStudent(form);
    if (Object.keys(errs).length) { setError(Object.values(errs).join('; ')); return; }
    const payload = { ...form, marks: Number(form.marks) };
    if (editingId) await request(`/students/${editingId}`, { method: 'PUT', body: JSON.stringify(payload) },
      () => setList(l => l.map(s => s.id === editingId ? { ...payload, id: editingId } : s)));
    else await request('/students', { method: 'POST', body: JSON.stringify(payload) },
      () => setList(l => [...l, { ...payload, id: Math.max(0, ...l.map(s => s.id)) + 1 }]));
    setEditingId(null);
  };
  const remove = id => request(`/students/${id}`, { method: 'DELETE' },
    () => setList(l => l.filter(s => s.id !== id)));
  const search = async e => {
    e.preventDefault();
    if (demoMode) { setList(demoStudents.filter(s => s.name.toLowerCase().includes(query.toLowerCase()))); return; }
    try { const res = await fetch(`${API_BASE}/students/search?name=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error(`Server responded ${res.status}`); setList(await res.json());
    } catch (err) { setError(`Search failed: ${err.message}`); }
  };
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  return (<><h2>Backend Integration (Spring Boot API)</h2>
    <p>API base: <code>{API_BASE}</code> {demoMode && <span className="tag warn">LOCAL DEMO DATA</span>}</p>
    {loading && <p>⏳ Loading students…</p>}
    {error && <p className="error-box">{error}</p>}
    <form onSubmit={search} className="row"><input placeholder="Search by name" value={query}
      onChange={e => setQuery(e.target.value)} /><button>Search</button>
      <button type="button" onClick={load}>Reload all</button></form>
    <section className="card"><h3>{editingId ? 'Update' : 'Register'} Student</h3>
      <form onSubmit={submit} className="row wrap">
        <input name="name" placeholder="Name" value={form.name} onChange={change} />
        <input name="roll" placeholder="Roll (CS101)" value={form.roll} onChange={change} />
        <input name="email" placeholder="Email" value={form.email} onChange={change} />
        <select name="department" value={form.department} onChange={change}>
          {['Computer Science','Information Technology','Electronics','Mechanical'].map(d => <option key={d}>{d}</option>)}</select>
        <select name="gender" value={form.gender} onChange={change}><option>Female</option><option>Male</option><option>Other</option></select>
        <input name="marks" type="number" min="0" max="100" value={form.marks} onChange={change} />
        <button type="submit">{editingId ? 'Update' : 'Register'}</button>
        {editingId && <button type="button" onClick={() => setEditingId(null)}>Cancel</button>}
      </form></section>
    <table><thead><tr><th>ID</th><th>Name</th><th>Roll</th><th>Department</th><th>Marks</th><th>Actions</th></tr></thead>
      <tbody>{list.map(s => (<tr key={s.id}><td>{s.id}</td><td>{s.name}</td><td>{s.roll}</td>
        <td>{s.department}</td><td>{s.marks}</td><td>
        <button onClick={() => { setEditingId(s.id); setForm({ ...s }); }}>Edit</button>{' '}
        <button onClick={() => remove(s.id)}>Delete</button></td></tr>))}</tbody></table>
    {!loading && !list.length && <p>No students to display.</p>}
  </>);
}
