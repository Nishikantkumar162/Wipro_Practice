import { useState } from 'react';
// Render-props pattern: component shares state/logic via a function-as-child.
export function ToggleProvider({ children }) {
  const [on, setOn] = useState(false);
  return children({ on, toggle: () => setOn(v => !v) });
}
export default function RenderPropsDemo() {
  return (<section className="card"><h3>Render Props Demo</h3>
    <ToggleProvider>{({ on, toggle }) => (<>
      <p>Toggle is <strong>{on ? 'ON — showing extra student info' : 'OFF'}</strong></p>
      {on && <p>Extra info: average marks of the class are computed from the student list.</p>}
      <button onClick={toggle}>{on ? 'Hide' : 'Show'} info</button></>)}
    </ToggleProvider></section>);
}
