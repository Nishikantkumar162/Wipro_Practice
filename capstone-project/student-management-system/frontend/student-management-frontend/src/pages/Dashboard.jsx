import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { list } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    (async () => {
      try {
        const [students, faculty, courses, enrollments, notifications] = await Promise.all([
          list('students'), list('faculty'), list('courses'), list('enrollments'), list('notifications'),
        ]);
        setStats({
          students: students.length, faculty: faculty.length, courses: courses.length,
          enrollments: enrollments.filter((e) => e.status === 'ENROLLED').length,
          notifications: notifications.length,
          departments: [...new Set(students.map((s) => s.department))].length,
        });
      } catch (e) { setError(e.message); }
    })();
  }, []);
  const cards = stats && [
    ['Students', stats.students, '/students'], ['Faculty', stats.faculty, '/faculty'],
    ['Courses', stats.courses, '/courses'], ['Active Enrollments', stats.enrollments, '/courses'],
    ['Departments', stats.departments, '/students'], ['Notifications', stats.notifications, '/notifications'],
  ];
  return (
    <section>
      <h1>Welcome, {user?.username}</h1>
      <p className="muted">Centralised student profiles, course registration, attendance and semester results.</p>
      {error && <div className="alert error">{error}</div>}
      {!stats && !error && <p className="muted">Loading dashboard...</p>}
      {cards && (
        <div className="stats-grid">
          {cards.map(([label, value, to]) => (
            <Link key={label} to={to} className="card stat"><span className="stat-value">{value}</span><span>{label}</span></Link>
          ))}
        </div>
      )}
      <div className="card">
        <h2>Quick actions</h2>
        <p><Link to="/students">Manage students</Link> · <Link to="/courses">Register for courses</Link> ·{' '}
        <Link to="/attendance">Check attendance %</Link> · <Link to="/results">View semester results</Link></p>
      </div>
    </section>
  );
}
