import { useEffect, useState } from 'react';
import { list, create, studentReport } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Results() {
  const { canWrite } = useAuth();
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [results, setResults] = useState([]);
  const [form, setForm] = useState({ studentId: '', courseId: '', semester: 5, internalMarks: '', externalMarks: '' });
  const [reportStudent, setReportStudent] = useState('');
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const load = async () => {
    try {
      const [s, c, r] = await Promise.all([list('students'), list('courses'), list('results')]);
      setStudents(s); setCourses(c); setResults(r);
    } catch (e) { setError(e.message); }
  };
  useEffect(() => { load(); }, []);
  const label = (rows, id, fmt) => { const r = rows.find((x) => x.id === id); return r ? fmt(r) : `#${id}`; };
  const submit = async (ev) => {
    ev.preventDefault(); setError(''); setMessage('');
    try {
      const saved = await create('results', {
        studentId: Number(form.studentId), courseId: Number(form.courseId),
        semester: Number(form.semester), internalMarks: Number(form.internalMarks),
        externalMarks: Number(form.externalMarks),
      });
      setMessage(`Result saved: total ${saved.totalMarks}/100, grade ${saved.grade} (computed on the server).`);
      await load();
    } catch (e) { setError(e.message); }
  };
  const showReport = async (ev) => {
    ev.preventDefault(); setError('');
    try { setReport(await studentReport(reportStudent)); }
    catch (e) { setError(e.message); }
  };
  const resultTable = (rows) => (
    <div className="table-wrap"><table>
      <thead><tr><th>Student</th><th>Course</th><th>Sem.</th><th>Internal /40</th><th>External /60</th><th>Total /100</th><th>Grade</th></tr></thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}>
            <td>{label(students, r.studentId, (s) => s.name)}</td>
            <td>{label(courses, r.courseId, (c) => c.code)}</td>
            <td>{r.semester}</td><td>{r.internalMarks}</td><td>{r.externalMarks}</td>
            <td><strong>{r.totalMarks}</strong></td><td><span className="badge">{r.grade}</span></td>
          </tr>
        ))}
      </tbody>
    </table></div>
  );
  return (
    <section>
      <h1>Exam Results</h1>
      {error && <div className="alert error">{error}</div>}
      {message && <div className="alert success">{message}</div>}
      {canWrite && (
        <form className="card inline-form" onSubmit={submit}>
          <select required value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })}>
            <option value="">Select student...</option>
            {students.map((s) => <option key={s.id} value={s.id}>{s.rollNumber} - {s.name}</option>)}
          </select>
          <select required value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })}>
            <option value="">Select course...</option>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.code} - {c.title}</option>)}
          </select>
          <input type="number" min="1" max="8" required placeholder="Semester" value={form.semester}
            onChange={(e) => setForm({ ...form, semester: e.target.value })} />
          <input type="number" min="0" max="40" required placeholder="Internal /40" value={form.internalMarks}
            onChange={(e) => setForm({ ...form, internalMarks: e.target.value })} />
          <input type="number" min="0" max="60" required placeholder="External /60" value={form.externalMarks}
            onChange={(e) => setForm({ ...form, externalMarks: e.target.value })} />
          <button className="btn primary">Save Result</button>
        </form>
      )}
      <div className="card">
        <h2>Semester Report</h2>
        <form className="inline-form" onSubmit={showReport}>
          <select required value={reportStudent} onChange={(e) => setReportStudent(e.target.value)}>
            <option value="">Select student...</option>
            {students.map((s) => <option key={s.id} value={s.id}>{s.rollNumber} - {s.name}</option>)}
          </select>
          <button className="btn primary">View Report</button>
        </form>
        {report && (
          <div>
            <p>Average total: <strong>{report.averageTotal}</strong> · Overall grade: <span className="badge">{report.overallGrade}</span></p>
            {report.results.length ? resultTable(report.results) : <p className="muted">No results for this student yet.</p>}
          </div>
        )}
      </div>
      <div className="card"><h2>All Results</h2>
        {results.length ? resultTable(results) : <p className="muted">No results yet.</p>}
      </div>
    </section>
  );
}
