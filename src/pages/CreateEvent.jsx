import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createEvent } from '../api';

const emptyForm = {
    title: '',
    club: '',
    category: 'Tech',
    date: '',
    seats: ''
};

export default function CreateEvent() {
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    const navigate = useNavigate();

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (
            !form.title.trim() ||
            !form.club.trim() ||
            !form.date ||
            Number(form.seats) <= 0
        ) {
            setError('Please fill all fields. Seats must be more than 0.');
            return;
        }

        try {
            setSaving(true);
            setError('');

            await createEvent({
                ...form,
                seats: Number(form.seats),
                registered: 0
            });

            navigate('/');
        } catch (err) {
            setError(err.message);
            setSaving(false);
        }
    }

    return (
        <main className="container">
            <div className="form-page">
                <Link to="/" className="back-link">
                    ← Back to events
                </Link>
                <h1>Create Event</h1>
                <p className="muted">
                    Publish a new campus event so students can discover and RSVP.
                </p>

                <form className="form" onSubmit={handleSubmit}>
                    <label>
                        Event Title
                        <input
                            name="title"
                            placeholder="e.g. Autumn Design Hackathon"
                            value={form.title}
                            onChange={handleChange}
                        />
                    </label>

                    <label>
                        Organizing Club
                        <input
                            name="club"
                            placeholder="e.g. Coding Club"
                            value={form.club}
                            onChange={handleChange}
                        />
                    </label>

                    <label>
                        Category
                        <select
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                        >
                            <option>Tech</option>
                            <option>Cultural</option>
                            <option>Sports</option>
                        </select>
                    </label>

                    <label>
                        Event Date
                        <input
                            type="date"
                            name="date"
                            value={form.date}
                            onChange={handleChange}
                        />
                    </label>

                    <label>
                        Total Seats
                        <input
                            type="number"
                            min="1"
                            name="seats"
                            placeholder="e.g. 100"
                            value={form.seats}
                            onChange={handleChange}
                        />
                    </label>

                    {error && (
                        <p role="alert" className="error">
                            {error}
                        </p>
                    )}

                    <button type="submit" disabled={saving}>
                        {saving ? 'Publishing...' : 'Publish Event'}
                    </button>
                </form>
            </div>
        </main>
    );
}
