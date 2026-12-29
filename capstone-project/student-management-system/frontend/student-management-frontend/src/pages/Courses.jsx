import { useEffect, useState } from 'react';
import CrudPage from '../components/CrudPage';
import { list, create, dropEnrollment } from '../services/api';
import { useAuth } from '../context/AuthContext';

const fields = [
  { key: 'code', label: 'Course Code', required: true },
  { key: 'title', label: 'Title', required: true },
  { key: 'department', label: 'Department', required: true },
  { key: 'credits', label: 'Credits', type: 'number', min: 1, max: 10, required: true },
  { key: 'semester', label: 'Semester', type: 'number', min: 1, max: 8, required: true },
  { key: 'facultyId', label: 'Faculty ID', type: 'number' },
];
const columns = [
  { key: 'code', label: 'Code' }, { key: 'title', label: 'Title' },
  { key: 'department', label: 'Dept.' }, { key: 'credits', label: 'Credits' },
  { key: 'semester', label: 'Sem.' }, { key: 'facultyId', label: 'Faculty ID' },
];

function Enrollments() {
  const { canWrite } = useAuth();
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [studentId, setStudentId] = useState('');
  const [courseId, setCourseId] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const load = async () => {
    try {
      const [s, c, e] = await Promise.all([list('students'), list('courses'), list('enrollments')]);
      setStudents(s); setCourses(c); setEnrollments(e);
    } catch (err) { setError(err.message); }
  };
  useEffect(() => { load(); }, []);
  const studentName = (id) => students.find((s) => s.id === id)?.name || `#${id}`;
  const courseName = (id) => { const c = courses.find((x) => x.id === id); return c ? `${c.code} - ${c.title}` : `#${id}`; };
  const enroll = async (ev) => {
    ev.preventDefault(); setError(''); setMessage('');
    try {
      await create('enrollments', { studentId: Number(studentId), courseId: Number(courseId) });
      setMessage('Student enrolled successfully.'); await load();
    } catch (err) { setError(err.message); }
  };
  const drop = async (id) => {
    try { await dropEnrollment(id); await load(); } catch (err) { setError(err.message); }
  };
  return (
    <div className="card">
      <h2>Course Registration</h2>
      {error && <div className="alert error">{error}</div>}
      {message && <div className="alert success">{message}</div>}
      {canWrite && (
        <form className="inline-form" onSubmit={enroll}>
          <select required value={studentId} onChange={(e) => setStudentId(e.target.value)}>
            <option value="">Select student...</option>
            {students.map((s) => <option key={s.id} value={s.id}>{s.rollNumber} - {s.name}</option>)}
          </select>
          <select required value={courseId} onChange={(e) => setCourseId(e.target.value)}>
            <option value="">Select course...</option>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.code} - {c.title}</option>)}
          </select>
          <button className="btn primary">Enroll</button>
        </form>
      )}
      {enrollments.length === 0 ? <p className="muted">No enrollments yet.</p> : (
        <div className="table-wrap"><table>
          <thead><tr><th>Student</th><th>Course</th><th>Enrolled On</th><th>Status</th>{canWrite && <th>Actions</th>}</tr></thead>
          <tbody>
            {enrollments.map((e) => (
              <tr key={e.id}>
                <td>{studentName(e.studentId)}</td><td>{courseName(e.courseId)}</td>
                <td>{e.enrolledOn}</td><td><span className="badge">{e.status}</span></td>
                {canWrite && <td>{e.status === 'ENROLLED' &&
                  <button className="btn small danger" onClick={() => drop(e.id)}>Drop</button>}</td>}
              </tr>
            ))}
          </tbody>
        </table></div>
      )}
    </div>
  );
}
export default function Courses() {
  return <CrudPage title="Courses" resource="courses" fields={fields} columns={columns}
    searchKeys={['code', 'title', 'department']} extra={<Enrollments />} />;
}
