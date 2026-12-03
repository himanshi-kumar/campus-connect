import { Link } from 'react-router-dom';

export default function EventCard({ event, isRegistered, onToggle }) {
    const taken = event.registered + (isRegistered ? 1 : 0);
    const seatsLeft = Math.max(0, event.seats - taken);
    const fillPercent = Math.min(100, Math.round((taken / event.seats) * 100));
    const badgeClass = `badge badge-${event.category.toLowerCase()}`;

    return (
        <article className="card">
            <div className="card-top">
                <span className={badgeClass}>{event.category}</span>
                <span className="muted" style={{ fontSize: '0.82rem' }}>
                    {event.date}
                </span>
            </div>

            <h3>
                <Link to={`/events/${event.id}`}>{event.title}</Link>
            </h3>

            <p className="card-meta">{event.club}</p>

            <div className="capacity">
                <div className="capacity-label">
                    <span>
                        {seatsLeft > 0 ? `${seatsLeft} seats left` : 'Sold out'}
                    </span>
                    <strong>
                        {taken}/{event.seats}
                    </strong>
                </div>
                <div className="capacity-track">
                    <div
                        className={`capacity-fill${seatsLeft === 0 ? ' full' : ''}`}
                        style={{ width: `${fillPercent}%` }}
                    />
                </div>
            </div>

            <button
                className={isRegistered ? 'btn btn-registered' : 'btn btn-primary'}
                onClick={() => onToggle(event.id)}
                disabled={seatsLeft === 0 && !isRegistered}
            >
                {isRegistered ? 'Cancel RSVP' : 'RSVP Now'}
            </button>
        </article>
    );
}
