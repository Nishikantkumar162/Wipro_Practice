import { Link } from 'react-router-dom';
// Reusable component receiving props: id, name, department, marks.
export default function StudentCard({ id, name, department, marks }) {
  return (<article className="card student-card">
    <h3>{name}</h3><p>ID: {id}</p><p>Department: {department}</p>
    <p>Marks: <strong>{marks}</strong> — {marks >= 40 ? '✅ Pass' : '❌ Fail'}</p>
    <Link to={`/students/${id}`}>View details →</Link></article>);
}
