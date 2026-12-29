import { useRef, useState } from 'react';
// useRef: focus an input, read its value, and access a DOM node directly.
export default function RefDemo() {
  const inputRef = useRef(null); const boxRef = useRef(null);
  const [read, setRead] = useState('');
  return (<section className="card"><h3>useRef Demo</h3>
    <input ref={inputRef} placeholder="Type something…" />
    <button onClick={() => inputRef.current.focus()}>Focus input</button>{' '}
    <button onClick={() => setRead(inputRef.current.value)}>Read value via ref</button>{' '}
    <button onClick={() => { boxRef.current.style.background = '#dbeafe'; boxRef.current.textContent = 'DOM node changed via ref!'; }}>Change DOM node</button>
    <p>Value read: <strong>{read || '(none yet)'}</strong></p>
    <div ref={boxRef} className="ref-box">This div is accessed through a ref.</div></section>);
}
