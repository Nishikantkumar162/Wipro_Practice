export default function StudentDetails({ student }) {
  if (!student) return <p>Student not found.</p>;
  const { id, name, department, marks, email, roll, gender } = student;
  return (<section className="card"><h2>{name}</h2>
    <p>ID: {id} · Roll: {roll}</p><p>Department: {department}</p>
    <p>Email: {email} · Gender: {gender}</p>
    <p>Marks: {marks} ({marks >= 40 ? 'Pass' : 'Fail'})</p></section>);
}
