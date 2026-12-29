export default function CourseList({ courses }) {
  return <ul className="list">{courses.map(c =>
    <li key={c.id}><strong>{c.title}</strong> — {c.credits} credits</li>)}</ul>;
}
