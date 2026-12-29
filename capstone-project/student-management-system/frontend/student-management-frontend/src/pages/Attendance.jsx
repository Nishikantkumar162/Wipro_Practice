import { useEffect, useState } from 'react';
import { list, create, attendanceSummary } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Attendance() {
  const { canWrite } = useAuth();
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ studentId: '', courseId: '', date: new Date().toISOString().slice(0, 10), status: 'PRESENT' });
  const [summaryStudent, setSummaryStudent] = useState('');
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const load = async () => {
    try {
      const [s, c, a] = await Promise.all([list('students'), list('courses'), list('attendance')]);
      setStudents(s); setCourses(c); setRecords(a);
    } catch (e) { setError(e.message); }
  };
  useEffect(() => { load(); }, []);
  const name = (rows, id, fmt) => { const r = rows.find((x) => x.id === id); return r ? fmt(r) : `#${id}`; };
  const mark = async (ev) => {
    ev.preventDefault(); setError(''); setMessage('');
    try {
      await create('attendance', { ...form, studentId: Number(form.studentId), courseId: Number(form.courseId) });
      setMessage('Attendance marked.'); await load();
    } catch (e) { setError(e.message); }
  };
  const showSummary = async (ev) => {
    ev.preventDefault(); setError('');
    try { setSummary(await attendanceSummary(summaryStudent)); }
    catch (e) { setError(e.message); }
  };
  return (
    <section>
      <h1>Attendance</h1>
      {error && <div className="alert error">{error}</div>}
      {message && <div className="alert success">{message}</div>}
      {canWrite && (
        <form className="card inline-form" onSubmit={mark}>
          <select required value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })}>
            <option value="">Select student...</option>
            {students.map((s) => <option key={s.id} value={s.id}>{s.rollNumber} - {s.name}</option>)}
          </select>
          <select required value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })}>
            <option value="">Select course...</option>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.code} - {c.title}</option>)}
          </select>
          <input type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option>PRESENT</option><option>ABSENT</option>
          </select>
          <button className="btn primary">Mark Attendance</button>
        </form>
      )}
      <div className="card">
        <h2>Attendance Percentage</h2>
        <form className="inline-form" onSubmit={showSummary}>
          <select required value={summaryStudent} onChange={(e) => setSummaryStudent(e.target.value)}>
            <option value="">Select student...</option>
            {students.map((s) => <option key={s.id} value={s.id}>{s.rollNumber} - {s.name}</option>)}
          </select>
          <button className="btn primary">View Summary</button>
        </form>
        {summary && (
          <div>
            <p>Overall: <strong>{summary.percentage}%</strong> ({summary.presentCount}/{summary.totalClasses} classes present)</p>
            <div className="progress"><div style={{ width: `${summary.percentage}%` }} /></div>
            {summary.perCourse.map((c) => (
              <p key={c.courseId}>{name(courses, c.courseId, (x) => `${x.code} - ${x.title}`)}: {c.percentage}% ({c.presentCount}/{c.totalClasses})</p>
            ))}
          </div>
        )}
      </div>
      <div className="card table-wrap"><table>
        <thead><tr><th>Student</th><th>Course</th><th>Date</th><th>Status</th></tr></thead>
        <tbody>
          {records.slice(-30).reverse().map((r) => (
            <tr key={r.id}>
              <td>{name(students, r.studentId, (s) => s.name)}</td>
              <td>{name(courses, r.courseId, (c) => c.code)}</td>
              <td>{r.date}</td><td><span className="badge">{r.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>{records.length === 0 && <p className="muted">No attendance records yet.</p>}</div>
    </section>
  );
}
