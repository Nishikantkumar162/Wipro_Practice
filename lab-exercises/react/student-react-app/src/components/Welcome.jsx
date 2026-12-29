// Exercise: first component displaying student information.
export default function Welcome({ name = 'Nishikant Kumar', course = 'Wipro TalentNext', roll = 'WT-2026' }) {
  return (<section className="card hero"><h1>Welcome, {name}!</h1>
    <p>Course: <strong>{course}</strong> · Roll No: <strong>{roll}</strong></p>
    <p>This app demonstrates every React lab exercise — use the navigation above.</p></section>);
}
