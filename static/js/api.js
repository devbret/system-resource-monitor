import { REQUEST_TIMEOUT_MS } from "./config.js";

export async function fetchData() {
  const response = await fetch("/api/resource", {
    signal: AbortSignal.timeout
      ? AbortSignal.timeout(REQUEST_TIMEOUT_MS)
      : undefined,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(
      body && body.error ? body.error : `server responded ${response.status}`,
    );
  }

  const payload = await response.json();

  if (payload.error) {
    throw new Error(payload.error);
  }

  return payload;
}
