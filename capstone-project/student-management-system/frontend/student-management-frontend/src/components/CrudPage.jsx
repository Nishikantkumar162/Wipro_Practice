import { useEffect, useState } from 'react';
import { list, create, update, remove } from '../services/api';
import { useAuth } from '../context/AuthContext';

// Reusable CRUD table + form. fields: [{key,label,type?,options?,required?}]
// columns: [{key,label,render?}]
export default function CrudPage({ title, resource, fields, columns, searchKeys = [], extra }) {
  const { canWrite, canDelete } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(null); // null = closed, {} = new, row = edit
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true); setError('');
    try { setRows(await list(resource)); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, [resource]);

  const visible = rows.filter((r) => !search || searchKeys.some((k) =>
    String(r[k] ?? '').toLowerCase().includes(search.toLowerCase())));

  const submit = async (ev) => {
    ev.preventDefault(); setSaving(true); setError('');
    const payload = {};
    fields.forEach((f) => {
      let v = form[f.key];
      if (f.type === 'number' && v !== '' && v != null) v = Number(v);
      payload[f.key] = v === '' ? null : v;
    });
    try {
      if (form.id) await update(resource, form.id, payload);
      else await create(resource, payload);
      setForm(null); await load();
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  };
  const onDelete = async (row) => {
    if (!window.confirm(`Delete this ${title.slice(0, -1).toLowerCase()} record?`)) return;
    try { await remove(resource, row.id); await load(); }
    catch (e) { setError(e.message); }
  };

  return (
    <section>
      <div className="page-head">
        <h1>{title}</h1>
        {canWrite && <button className="btn primary" onClick={() => setForm({})}>+ Add</button>}
      </div>
      {searchKeys.length > 0 && (
        <input className="search" placeholder={`Search ${title.toLowerCase()}...`} value={search}
          onChange={(e) => setSearch(e.target.value)} />
      )}
      {error && <div className="alert error">{error}</div>}
      {form && (
        <form className="card form-grid" onSubmit={submit}>
          <h2>{form.id ? 'Edit' : 'Add'} {title.slice(0, -1)}</h2>
          {fields.map((f) => (
            <label key={f.key}>{f.label}
              {f.options ? (
                <select required={f.required} value={form[f.key] ?? ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}>
                  <option value="">Select...</option>
                  {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              ) : (
                <input type={f.type || 'text'} required={f.required} min={f.min} max={f.max}
                  value={form[f.key] ?? ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
              )}
            </label>
          ))}
          <div className="form-actions">
            <button className="btn primary" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
            <button type="button" className="btn" onClick={() => setForm(null)}>Cancel</button>
          </div>
        </form>
      )}
      {loading ? <p className="muted">Loading...</p> : visible.length === 0 ? (
        <p className="muted">No records found.</p>
      ) : (
        <div className="card table-wrap"><table>
          <thead><tr>{columns.map((c) => <th key={c.key}>{c.label}</th>)}{(canWrite || canDelete) && <th>Actions</th>}</tr></thead>
          <tbody>
            {visible.map((row) => (
              <tr key={row.id}>
                {columns.map((c) => <td key={c.key}>{c.render ? c.render(row) : row[c.key] ?? '-'}</td>)}
                {(canWrite || canDelete) && (
                  <td className="actions">
                    {canWrite && <button className="btn small" onClick={() => setForm(row)}>Edit</button>}
                    {canDelete && <button className="btn small danger" onClick={() => onDelete(row)}>Delete</button>}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table></div>
      )}
      {extra}
    </section>
  );
}
