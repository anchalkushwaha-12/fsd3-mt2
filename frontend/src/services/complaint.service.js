const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const COMPLAINTS_URL = `${API_BASE_URL}/api/complaints`;

async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
}

export async function createComplaint(complaintData) {
  const response = await fetch(COMPLAINTS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(complaintData),
  });
  return handleResponse(response);
}

export async function getAllComplaints(filters = {}) {
  const params = new URLSearchParams();
  if (filters.rollNumber?.trim()) params.set('rollNumber', filters.rollNumber.trim());
  if (filters.category && filters.category !== 'All') params.set('category', filters.category);
  if (filters.status && filters.status !== 'All') params.set('status', filters.status);

  const query = params.toString();
  const url = query ? `${COMPLAINTS_URL}?${query}` : COMPLAINTS_URL;

  const response = await fetch(url);
  return handleResponse(response);
}

export async function getComplaintById(id) {
  const response = await fetch(`${COMPLAINTS_URL}/${encodeURIComponent(id)}`);
  return handleResponse(response);
}

export async function updateComplaint(id, updates) {
  const response = await fetch(`${COMPLAINTS_URL}/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  return handleResponse(response);
}

export async function deleteComplaint(id) {
  const response = await fetch(`${COMPLAINTS_URL}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
}
