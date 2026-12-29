import { useState } from 'react';
// useState counter + onClick event handling.
export default function Counter() {
  const [count, setCount] = useState(0);
  return (<section className="card"><h3>Counter (useState)</h3><p className="big">{count}</p>
    <button onClick={() => setCount(c => c + 1)}>Increment</button>{' '}
    <button onClick={() => setCount(c => c - 1)}>Decrement</button>{' '}
    <button onClick={() => setCount(0)}>Reset</button></section>);
}
