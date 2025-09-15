const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function authHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function register(data) {
  const res = await fetch(`${API}/auth/register`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function login(data) {
  const res = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function fetchEvents() {
  const res = await fetch(`${API}/events`);
  return res.json();
}

export async function fetchEvent(id) {
  const res = await fetch(`${API}/events/${id}`);
  return res.json();
}

export async function createEvent(event) {
  const res = await fetch(`${API}/events`, {
    method:'POST',
    headers: { 'Content-Type':'application/json', ...authHeaders() },
    body: JSON.stringify(event)
  });
  return res.json();
}

export async function registerForEvent(eventId) {
  const res = await fetch(`${API}/registrations/${eventId}`, {
    method: 'POST',
    headers: authHeaders()
  });
  return res.json();
}

export async function getMyRegistrations() {
  const res = await fetch(`${API}/registrations/me`, {
    headers: authHeaders()
  });
  return res.json();
}

export async function cancelRegistration(regId) {
  const res = await fetch(`${API}/registrations/${regId}/cancel`, {
    method: 'PUT',
    headers: authHeaders()
  });
  return res.json();
}

export async function getEventRegistrations(eventId) {
  const res = await fetch(`${API}/registrations/event/${eventId}`, {
    headers: authHeaders()
  });
  return res.json();
}
