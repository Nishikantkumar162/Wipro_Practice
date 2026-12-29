import { useState } from 'react';
// Marks calculator: total, average and pass/fail from three subjects (onChange).
export default function MarksCalculator() {
  const [marks, setMarks] = useState({ maths: '', physics: '', chemistry: '' });
  const values = Object.values(marks).map(Number);
  const entered = Object.values(marks).every(v => v !== '');
  const total = values.reduce((a, b) => a + b, 0);
  const average = entered ? (total / 3).toFixed(2) : '-';
  const result = !entered ? 'Enter all marks' : values.every(m => m >= 40) ? '✅ Pass' : '❌ Fail';
  const change = e => setMarks({ ...marks, [e.target.name]: e.target.value });
  return (<section className="card"><h3>Marks Calculator</h3>
    {Object.keys(marks).map(k => (<label key={k}>{k[0].toUpperCase() + k.slice(1)}
      <input type="number" name={k} min="0" max="100" value={marks[k]} onChange={change} /></label>))}
    <p>Total: <strong>{entered ? total : '-'}</strong> · Average: <strong>{average}</strong> · Result: <strong>{result}</strong></p>
  </section>);
}
