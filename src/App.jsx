import { Routes, Route, NavLink, Link } from 'react-router-dom';
import Home from './pages/Home';
import EventDetails from './pages/EventDetails';
import CreateEvent from './pages/CreateEvent';

export default function App() {
  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <Link to="/" className="nav-brand">
            <span className="nav-brand-dot" aria-hidden="true" />
            CampusConnect
          </Link>
          <nav className="nav-links" aria-label="Primary">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              Events
            </NavLink>
            <NavLink
              to="/create"
              className={({ isActive }) =>
                isActive ? 'nav-link nav-link-cta active' : 'nav-link nav-link-cta'
              }
            >
              + Create Event
            </NavLink>
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/create" element={<CreateEvent />} />
        <Route
          path="*"
          element={
            <main className="container">
              <div className="status-box">
                <p>Page not found.</p>
                <Link to="/" className="back-link">
                  ← Back to events
                </Link>
              </div>
            </main>
          }
        />
      </Routes>
    </>
  );
}
