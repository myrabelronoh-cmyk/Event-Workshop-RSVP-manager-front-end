
const API = import.meta.env.VITE_API_URL || "https://event-manager-backend-1-ixx2.onrender.com";

export function getToken() {
  return localStorage.getItem("token");
}

async function request(path, options = {}) {
  const token = getToken();

  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  if (res.status === 204) return null;

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const message = Array.isArray(data.detail)
      ? data.detail.map((d) => `${d.loc.at(-1)}: ${d.msg}`).join(", ")
      : typeof data.detail === "string"
        ? data.detail
        : "Something went wrong";

    throw new Error(message);
  }

  return data;
}

// Create a new RSVP.
export function saveRsvp(event, status) {
  return request(`/events/${event.id}/rsvps`, {
    method: "POST",
    body: JSON.stringify({ status }),
  });
}

// Update an existing RSVP.
export function updateRsvp(eventId, status) {
  return request(`/events/${eventId}/rsvps/me`, {
    method: "PUT",
    body: JSON.stringify({ status }),
  });
}

// Cancel an RSVP.
export function cancelRsvp(eventId) {
  return request(`/events/${eventId}/rsvps/me`, {
    method: "DELETE",
  });
}

// Get the logged-in attendee's RSVP for one event.
export function getRsvpStatus(eventId) {
  return request(`/events/${eventId}/rsvps/me`);
}

// Get attendance counts for an event.
export function getEventCounts(eventId) {
  return request(`/events/${eventId}/rsvps/summary`);
}

// Get the logged-in attendee's RSVP summary.
export function getRsvpSummary() {
  return request("/api/my-rsvps/summary");
}

// Get all RSVPs belonging to the logged-in attendee.
export function getMyRsvps() {
  return request("/api/my-rsvps");
}

// Get all attendees registered for an organizer's event.
export function getEventAttendees(eventId) {
  return request(`/api/events/${eventId}/rsvps`);
}
