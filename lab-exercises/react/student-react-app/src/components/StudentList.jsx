import StudentCard from './StudentCard.jsx';
// Composition: StudentList composes reusable StudentCard components.
export default function StudentList({ students }) {
  if (!students.length) return <p>No students found.</p>;
  return <div className="grid">{students.map(s => <StudentCard key={s.id} {...s} />)}</div>;
}
