const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const DASHBOARD_URL = `${API_BASE_URL}/api/dashboard`;

export async function getDashboardStats() {
  const response = await fetch(DASHBOARD_URL);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Failed to load dashboard stats (${response.status})`);
  }
  return data;
}
