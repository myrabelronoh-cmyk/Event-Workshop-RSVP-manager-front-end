cat > src/pages/AttendeeDashboard.jsx 
import { useEffect, useState } from "react";
import Dashboard from "./Dashboard.jsx";
import { useAuth } from "../context/useAuth.js";
import EventCard from "../components/EventCard.jsx";
import PayButton from "../components/PayButton.jsx";

const API = "http://127.0.0.1:8000";

export default function AttendeeDashboard() {
  const { user, logout } = useAuth();
  const [events, setEvents] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/events`)
      .then((res) => {
        if (!res.ok) throw new Error("Could not load events");
        return res.json();
      })
      .then(setEvents)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (

    <div className="min-h-screen bg-slate-100">

      <header className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Welcome back</p>
            <p className="font-semibold text-slate-900">
              {user?.displayName || user?.email || "Attendee"}
            </p>
          </div>

          <button
            type="button"
            onClick={logout}
            className="rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50"
          >
            Log out
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-5xl p-6">
        <section className="rounded-lg bg-white p-8 shadow-lg">
          <h1 className="text-3xl font-bold text-slate-900">Attendee Dashboard</h1>
          <p className="mt-2 text-slate-600">Browse workshops and RSVP with M-Pesa.</p>

          {loading && <p className="mt-6 text-slate-500">Loading events...</p>}
          {error && <p className="mt-6 text-red-600">{error}</p>}
          {!loading && !error && events.length === 0 && (
            <p className="mt-6 text-slate-500">No events yet.</p>
          )}

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event}>
                <PayButton eventId={event.id} />
              </EventCard>
            ))}
          </div>
        </section>

        <div className="mt-8">
          <Dashboard />
        </div>
      </div>
  


      <section className="mx-auto max-w-5xl px-6 py-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Attendee Dashboard
        </h1>

        <p className="mt-2 text-slate-600">
          Browse workshops and RSVP with M-Pesa.
        </p>

        {loading && (
          <p className="mt-6 text-slate-500">Loading events...</p>
        )}

        {error && (
          <p className="mt-6 text-red-600">{error}</p>
        )}

        {!loading && !error && events.length === 0 && (
          <p className="mt-6 text-slate-500">No events yet.</p>
        )}

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event}>
              <PayButton eventId={event.id} />
            </EventCard>
          ))}
        </div>
      </section>

      <Dashboard />
    </div>
  );
}