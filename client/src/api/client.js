const API_BASE = "/api";

async function fetchJson(path) {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) {
    throw new Error(`API ${path} failed (${res.status})`);
  }
  return res.json();
}

export const api = {
  getSiteConfig: () => fetchJson("/site-config"),
  getTeam: () => fetchJson("/team"),
  getTeamMember: (id) => fetchJson(`/team/${encodeURIComponent(id)}`),
  getEvents: () => fetchJson("/events"),
  getInitiatives: () => fetchJson("/initiatives")
};
