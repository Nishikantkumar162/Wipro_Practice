import { Component, useEffect, useState } from 'react';
// Class component lifecycle methods.
export class LifecycleClass extends Component {
  state = { count: 0 };
  componentDidMount() { console.log('[Class] componentDidMount'); }
  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) console.log('[Class] componentDidUpdate', this.state.count);
  }
  componentWillUnmount() { console.log('[Class] componentWillUnmount'); }
  render() { return (<section className="card"><h3>Class Lifecycle</h3>
    <p>Count: {this.state.count} (watch the browser console)</p>
    <button onClick={() => this.setState(s => ({ count: s.count + 1 }))}>Update</button></section>); }
}
// useEffect equivalent of mount / update / unmount.
export function LifecycleHooks() {
  const [count, setCount] = useState(0);
  useEffect(() => { console.log('[Hooks] mounted'); return () => console.log('[Hooks] unmounted (cleanup)'); }, []);
  useEffect(() => { console.log('[Hooks] count changed:', count); }, [count]);
  return (<section className="card"><h3>useEffect Lifecycle</h3><p>Count: {count}</p>
    <button onClick={() => setCount(c => c + 1)}>Update</button></section>);
}
export default function LifecycleDemo() {
  const [show, setShow] = useState(true);
  return (<div><button onClick={() => setShow(s => !s)}>{show ? 'Unmount' : 'Mount'} lifecycle demos</button>
    {show && <div className="grid"><LifecycleClass /><LifecycleHooks /></div>}</div>);
}
