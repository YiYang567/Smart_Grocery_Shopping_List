import { API_URL, PROJECT_KEY } from "./config";
import { loadTokens, saveTokens, clearTokens } from "./tokenStorage";
import type { Tokens } from "./tokenStorage";

let session: Tokens | null = null;

export async function initializeSession() {
  session = await loadTokens();
  return session !== null;
}

export async function setSession(tokens: Tokens) {
  session = tokens;
  await saveTokens(tokens);
}

export async function endSession() {
  session = null;
  await clearTokens();
}

export async function apiFetch<T>(
  path: string,
  options: {
    method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    body?: unknown;
    auth?: boolean;
  } = {}
): Promise<T> {
  const {
    method = "GET",
    body,
    auth = true,
  } = options;

  const headers: Record<string, string> = {
    "X-Project-Key": PROJECT_KEY,
  };

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (auth && session?.accessToken) {
    headers.Authorization = `Bearer ${session.accessToken}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      error?.error?.message ?? `Request failed: ${response.status}`
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}