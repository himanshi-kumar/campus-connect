import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getEvent } from '../api';

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    getEvent(id)
      .then((data) => setEvent(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <main className="container">
        <div className="status-box">Loading event details...</div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="container">
        <Link to="/" className="back-link">
          ← Back to events
        </Link>
        <p role="alert" className="error">
          {error}
        </p>
      </main>
    );
  }

  const seatsLeft = Math.max(0, event.seats - event.registered);
  const fillPercent = Math.min(
    100,
    Math.round((event.registered / event.seats) * 100)
  );
  const badgeClass = `badge badge-${event.category.toLowerCase()}`;

  return (
    <main className="container">
      <Link to="/" className="back-link">
        ← Back to events
      </Link>

      <article className="card details">
        <div>
          <span className={badgeClass}>{event.category}</span>
        </div>
        <h1>{event.title}</h1>
        <p className="muted">Organised by {event.club}</p>

        <div className="details-grid">
          <div className="details-item">
            <span>Date</span>
            <strong>{event.date}</strong>
          </div>
          <div className="details-item">
            <span>Organizer</span>
            <strong>{event.club}</strong>
          </div>
          <div className="details-item">
            <span>Availability</span>
            <strong>
              {seatsLeft > 0 ? `${seatsLeft} seats left` : 'Sold out'}
            </strong>
          </div>
        </div>

        <div className="capacity" style={{ marginBottom: 0 }}>
          <div className="capacity-label">
            <span>Seats filled</span>
            <strong>
              {event.registered} of {event.seats} taken
            </strong>
          </div>
          <div className="capacity-track">
            <div
              className={`capacity-fill${seatsLeft === 0 ? ' full' : ''}`}
              style={{ width: `${fillPercent}%` }}
            />
          </div>
        </div>
      </article>
    </main>
  );
}
