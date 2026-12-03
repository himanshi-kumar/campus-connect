import { useState, useEffect } from 'react';
import { getEvents } from '../api';

import EventCard from '../components/EventCard';
import StatCard from '../components/StatCard';

const categories = ['All', 'Tech', 'Cultural', 'Sports'];

export default function Home() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [registeredIds, setRegisteredIds] = useState([]);

    useEffect(() => {
        getEvents()
            .then((data) => setEvents(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const filtered = events.filter(
        (e) =>
            e.title.toLowerCase().includes(search.toLowerCase()) &&
            (category === 'All' || e.category === category)
    );

    function toggleRegister(id) {
        setRegisteredIds((prev) =>
            prev.includes(id)
                ? prev.filter((x) => x !== id)
                : [...prev, id]
        );
    }

    if (loading) {
        return (
            <main className="container">
                <div className="status-box">Loading campus events...</div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="container">
                <p role="alert" className="error">
                    Could not load events: {error}
                </p>
            </main>
        );
    }

    return (
        <main className="container">
            <header className="hero">
                <span className="hero-eyebrow">Campus Events Directory</span>
                <h1>CampusConnect</h1>
                <p className="muted">
                    Discover, host, and RSVP to upcoming club events across campus.
                </p>
            </header>

            <section className="stats" aria-label="Event summary">
                <StatCard label="Total events" value={events.length} />
                <StatCard label="Showing" value={filtered.length} />
                <StatCard label="My RSVPs" value={registeredIds.length} />
            </section>

            <section className="controls" aria-label="Search and filter">
                <div className="search-wrap">
                    <svg
                        className="search-icon"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search events by title..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        aria-label="Search events"
                    />
                </div>

                <div className="chips">
                    {categories.map((c) => (
                        <button
                            key={c}
                            className={c === category ? 'chip active' : 'chip'}
                            onClick={() => setCategory(c)}
                        >
                            {c}
                        </button>
                    ))}
                </div>
            </section>

            {filtered.length === 0 ? (
                <div className="status-box">No events match your current filter.</div>
            ) : (
                <section className="grid">
                    {filtered.map((e) => (
                        <EventCard
                            key={e.id}
                            event={e}
                            isRegistered={registeredIds.includes(e.id)}
                            onToggle={toggleRegister}
                        />
                    ))}
                </section>
            )}
        </main>
    );
}
