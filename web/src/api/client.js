export async function apiRequest(path, options) {
  const response = await fetch(`/api${path}`, options);
  if (!response.ok) {
    // The Vite proxy answers without JSON when the API is stopped.
    const body = await response.json().catch(() => null);
    const error = new Error(body?.error ?? "Eroare de server");
    error.status = response.status;
    throw error;
  }
  return response.status === 204 ? null : response.json();
}
