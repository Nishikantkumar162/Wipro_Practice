import { useEffect } from 'react';
// Higher-Order Component: wraps a component and logs mount + received props.
export default function withLogger(Wrapped, label) {
  return function LoggedComponent(props) {
    useEffect(() => { console.log(`[withLogger] ${label} mounted with props:`, props); }, []);
    return (<div className="logged"><p className="tag">withLogger → {label}</p><Wrapped {...props} /></div>);
  };
}
