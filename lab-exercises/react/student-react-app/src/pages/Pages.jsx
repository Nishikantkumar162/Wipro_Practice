import { Link, Outlet, useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import Welcome from '../components/Welcome.jsx';
import StudentList from '../components/StudentList.jsx';
import CourseList from '../components/CourseList.jsx';
import StudentDetails from '../components/StudentDetails.jsx';
import StudentSearch from '../components/StudentSearch.jsx';
import Counter from '../components/Counter.jsx';
import MarksCalculator from '../components/MarksCalculator.jsx';
import RefDemo from '../components/RefDemo.jsx';
import LifecycleDemo from '../components/Lifecycle.jsx';
import { ControlledRegistrationForm, UncontrolledRegistrationForm } from '../components/RegistrationForm.jsx';
import withLogger from '../components/withLogger.jsx';
import RenderPropsDemo from '../components/RenderProps.jsx';
import { students, courses } from '../data/students.js';
import { useAuth } from '../context/AuthContext.jsx';

const LoggedStudentList = withLogger(StudentList, 'StudentList');
const LoggedCourseList = withLogger(CourseList, 'CourseList');

export function Home() {
  return (<><Welcome /><section className="card"><h2>Featured Students</h2>
    <StudentList students={students.slice(0, 3)} /></section></>);
}
// Nested routing: /students renders this layout, children render in <Outlet/>.
export function StudentsLayout() {
  return (<><h2>Students</h2><p><Link to="/students">All students</Link> · <Link to="/register">Add student</Link></p><Outlet /></>);
}
export function StudentsIndex() { return <StudentSearch students={students} />; }
export function StudentDetailPage() {           // dynamic route /students/:id
  const { id } = useParams();
  return <><StudentDetails student={students.find(s => s.id === Number(id))} />
    <p><Link to="/students">← Back to students</Link></p></>;
}
export function Courses() {
  return (<><h2>Courses</h2><section className="card"><CourseList courses={courses} /></section></>);
}
export function About() {
  return (<section className="card"><h2>About</h2>
    <p>React lab exercises for Wipro TalentNext: components, props, state, events, refs,
    lifecycle, forms, HOCs, render props, routing, Context API and backend integration.</p></section>);
}
export function Exercises() {
  return (<><h2>React Exercises</h2>
    <div className="grid"><Counter /><MarksCalculator /></div>
    <RefDemo /><LifecycleDemo />
    <section className="card"><h3>withLogger HOC</h3>
      <LoggedStudentList students={students} /><LoggedCourseList courses={courses} /></section>
    <RenderPropsDemo />
    <section className="card"><h3>HOC vs Render Props vs Normal Components</h3>
      <table><thead><tr><th>Approach</th><th>How it shares logic</th><th>Trade-offs</th></tr></thead><tbody>
      <tr><td>Normal component</td><td>Props only; logic duplicated or lifted up</td><td>Simplest; duplication as features grow</td></tr>
      <tr><td>HOC (withLogger)</td><td>Wraps a component, injects props/behaviour</td><td>Reusable, but wrapper nesting &amp; prop-name collisions</td></tr>
      <tr><td>Render props</td><td>Passes state to a function child</td><td>Explicit &amp; flexible; callback nesting in JSX</td></tr>
      </tbody></table>
      <p>Modern React usually prefers custom hooks, but all three patterns appear in existing codebases.</p></section>
  </>);
}
export function Register() {
  return (<><h2>Student Registration</h2>
    <div className="grid"><ControlledRegistrationForm /><UncontrolledRegistrationForm /></div></>);
}
export function Login() {
  const [name, setName] = useState(''); const { login } = useAuth(); const navigate = useNavigate();
  const submit = e => { e.preventDefault(); if (name.trim()) { login(name.trim()); navigate('/dashboard'); } };
  return (<section className="card narrow"><h2>Login</h2>
    <p>Demo login (Context API) — any name works, e.g. <em>admin</em>.</p>
    <form onSubmit={submit}><label>Username<input value={name} onChange={e => setName(e.target.value)} required /></label>
    <button type="submit">Login</button></form></section>);
}
export function Dashboard() {
  const { user } = useAuth();
  const avg = (students.reduce((a, s) => a + s.marks, 0) / students.length).toFixed(1);
  return (<section className="card"><h2>Student Dashboard</h2>
    <p>Welcome, <strong>{user}</strong> — this route is protected by ProtectedRoute + AuthContext.</p>
    <p>Total students: {students.length} · Average marks: {avg} ·
       Passed: {students.filter(s => s.marks >= 40).length}</p>
    <StudentList students={students} /></section>);
}
export function NotFound() { return <section className="card"><h2>404 — Page not found</h2><Link to="/">Go home</Link></section>; }
