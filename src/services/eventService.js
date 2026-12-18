
const API = import.meta.env.VITE_API_URL || "https://event-manager-backend-1-ixx2.onrender.com";

// Get the Firebase token saved by AuthProvider.
function getToken() {
  return localStorage.getItem("token");
}

// Convert frontend fields into the names expected by FastAPI.
function toApiEvent(event) {
  const { startTime, endTime, ...rest } = event;

  return {
    ...rest,
    ...(startTime !== undefined ? { start_time: startTime } : {}),
    ...(endTime !== undefined ? { end_time: endTime } : {}),
  };
}

// Convert backend fields into the names used by React components.
function fromApiEvent(event) {
  if (!event) return event;

  const result = { ...event };

  if (event.start_time) {
    result.startTime = event.start_time.slice(0, 5);
    result.time = result.startTime;
  }

  if (event.end_time) {
    result.endTime = event.end_time.slice(0, 5);
  }

  return result;
}

// Common function for sending requests to the backend.
async function req(path, options = {}) {
  const token = getToken();

  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  // DELETE returns 204, which has no JSON response body.
  if (res.status === 204) return null;

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const message =
      typeof data.detail === "string"
        ? data.detail
        : "Request failed";

    throw new Error(message);
  }

  return data;
}

// Fetch all events.
export async function getEvents() {
  const data = await req("/events/");

  return Array.isArray(data)
    ? data.map(fromApiEvent)
    : data;
}

// Fetch one event.
export async function getEvent(id) {
  const data = await req(`/events/${id}`);

  return fromApiEvent(data);
}

// Create an event.
export async function createEvent(payload) {
  return req("/events/", {
    method: "POST",
    body: JSON.stringify(toApiEvent(payload)),
  });
}

// Update an event.
export async function updateEvent(id, payload) {
  return req(`/events/${id}`, {
    method: "PUT",
    body: JSON.stringify(toApiEvent(payload)),
  });
}

// Delete an event.
export async function deleteEvent(id) {
  return req(`/events/${id}`, {
    method: "DELETE",
  });
}
