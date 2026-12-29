import { useRef, useState } from 'react';
const DEPARTMENTS = ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical'];
const ROLL_PATTERN = /^[A-Z]{2}\d{3}$/;          // e.g. CS101
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function validateStudent(v) {
  const errors = {};
  if (!v.name.trim()) errors.name = 'Name is required';
  if (!ROLL_PATTERN.test(v.roll)) errors.roll = 'Roll must look like CS101 (2 letters + 3 digits)';
  if (!EMAIL_PATTERN.test(v.email)) errors.email = 'Enter a valid email address';
  if (!v.department) errors.department = 'Select a department';
  if (!v.gender) errors.gender = 'Select a gender';
  return errors;
}
function Fields({ values, errors, onChange, refs }) {
  const p = (name) => refs ? { ref: refs[name], name, defaultValue: '' }
                           : { name, value: values[name], onChange };
  return (<>
    <label>Full name<input {...p('name')} placeholder="e.g. Aarav Sharma" /></label>{errors.name && <span className="error">{errors.name}</span>}
    <label>Roll number<input {...p('roll')} placeholder="CS101" /></label>{errors.roll && <span className="error">{errors.roll}</span>}
    <label>Email<input {...p('email')} placeholder="name@example.com" /></label>{errors.email && <span className="error">{errors.email}</span>}
    <label>Department<select {...p('department')}><option value="">-- Select --</option>
      {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}</select></label>{errors.department && <span className="error">{errors.department}</span>}
    <fieldset><legend>Gender</legend>{['Male', 'Female', 'Other'].map(g => (
      <label key={g} className="inline"><input type="radio" name="gender" value={g}
        {...(refs ? { ref: el => { if (el && el.value === g) refs.gender = el; } }
                  : { checked: values.gender === g, onChange })} /> {g}</label>))}
    </fieldset>{errors.gender && <span className="error">{errors.gender}</span>}
  </>);
}
// Reusable registration form — controlled variant (React state owns the values).
export function ControlledRegistrationForm({ onSubmit }) {
  const [values, setValues] = useState({ name: '', roll: '', email: '', department: '', gender: '' });
  const [errors, setErrors] = useState({}); const [submitted, setSubmitted] = useState(null);
  const change = e => setValues({ ...values, [e.target.name]: e.target.value });
  const submit = e => { e.preventDefault(); const errs = validateStudent(values); setErrors(errs);
    if (!Object.keys(errs).length) { setSubmitted(values); onSubmit?.(values); } };
  return (<section className="card"><h3>Student Registration (Controlled)</h3>
    <form onSubmit={submit} noValidate><Fields values={values} errors={errors} onChange={change} />
      <button type="submit">Register</button></form>
    {submitted && <SubmittedDetails student={submitted} />}</section>);
}
// Uncontrolled variant (values read from the DOM via refs on submit).
export function UncontrolledRegistrationForm({ onSubmit }) {
  const refs = { name: useRef(), roll: useRef(), email: useRef(), department: useRef(), gender: null };
  const formRef = useRef(null);
  const [errors, setErrors] = useState({}); const [submitted, setSubmitted] = useState(null);
  const submit = e => { e.preventDefault();
    const values = { name: refs.name.current.value, roll: refs.roll.current.value,
      email: refs.email.current.value, department: refs.department.current.value,
      gender: formRef.current.querySelector('input[name="gender"]:checked')?.value || '' };
    const errs = validateStudent(values); setErrors(errs);
    if (!Object.keys(errs).length) { setSubmitted(values); onSubmit?.(values); } };
  return (<section className="card"><h3>Student Registration (Uncontrolled)</h3>
    <form ref={formRef} onSubmit={submit} noValidate><Fields errors={errors} refs={refs} />
      <button type="submit">Register</button></form>
    {submitted && <SubmittedDetails student={submitted} />}</section>);
}
export function SubmittedDetails({ student }) {
  return (<div className="success"><h4>✅ Submitted Details</h4>
    <p>Name: {student.name} · Roll: {student.roll}</p>
    <p>Email: {student.email} · Department: {student.department} · Gender: {student.gender}</p></div>);
}
export default ControlledRegistrationForm;
