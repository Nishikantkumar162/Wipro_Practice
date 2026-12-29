import { useEffect, useState } from 'react';
import { list } from '../services/api';

export default function Notifications() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    list('notifications')
      .then((data) => setRows([...data].reverse()))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);
  return (
    <section>
      <h1>Notifications</h1>
      <p className="muted">Created by notification-service from <code>StudentRegistered</code> Kafka events
        published whenever a new student is added.</p>
      {error && <div className="alert error">{error}</div>}
      {loading ? <p className="muted">Loading...</p> : rows.length === 0 ? (
        <p className="muted">No notifications yet. Add a student to generate one.</p>
      ) : (
        <div className="card table-wrap"><table>
          <thead><tr><th>Event</th><th>Message</th><th>Received</th><th>Read</th></tr></thead>
          <tbody>
            {rows.map((n) => (
              <tr key={n.id}>
                <td><span className="badge">{n.eventType}</span></td>
                <td className="mono">{n.message}</td>
                <td>{String(n.receivedAt).replace('T', ' ').slice(0, 19)}</td>
                <td>{n.readFlag ? 'Yes' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </table></div>
      )}
    </section>
  );
}
