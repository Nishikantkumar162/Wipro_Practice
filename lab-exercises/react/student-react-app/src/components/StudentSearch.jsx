import { useState } from 'react';
import StudentList from './StudentList.jsx';
// Student search with state (onChange filters the list live).
export default function StudentSearch({ students }) {
  const [query, setQuery] = useState('');
  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(query.toLowerCase()) ||
    s.department.toLowerCase().includes(query.toLowerCase()));
  return (<section><label>Search by name or department
    <input placeholder="e.g. Priya or Computer" value={query} onChange={e => setQuery(e.target.value)} /></label>
    <p>{filtered.length} student(s) found</p><StudentList students={filtered} /></section>);
}
