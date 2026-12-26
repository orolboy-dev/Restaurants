const API_BASE = "http://localhost:5000/api";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "So‘rovda xatolik yuz berdi");
  }
  return data;
}

export function loginAdmin(credentials) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

export function createReservation(payload) {
  return request("/reservations", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getReservationByCode(code) {
  return request(`/reservations/${encodeURIComponent(code.trim())}`);
}

export function fetchReservations(token) {
  return request("/reservations", {
    headers: { Authorization: `Bearer ${token}` },
  });
}
