const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://your-api-id.execute-api.us-east-1.amazonaws.com/prod";

export async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}