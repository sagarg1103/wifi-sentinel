const API_BASE = "http://localhost:8000";

export async function scanNearbyNetworks() {
  const response = await fetch(`${API_BASE}/api/scan`);
  if (!response.ok) throw new Error("Failed to scan networks");
  return response.json();
}

export async function predictNetworks(networks: Array<{
  ssid: string;
  bssid: string;
  signal: number;
  channel: number;
  encryption: string;
  frequency?: string;
}>) {
  const response = await fetch(`${API_BASE}/api/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ networks }),
  });
  if (!response.ok) throw new Error("Failed to get predictions");
  return response.json();
}

export async function healthCheck() {
  const response = await fetch(`${API_BASE}/api/health`);
  return response.json();
}
