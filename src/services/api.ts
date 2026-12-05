import { API_URL, PROJECT_KEY } from "../config";
import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  saveTokens,
} from "./tokenStorage";

type ApiOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  accessToken?: string;
  retry?: boolean;
};

type ApiErrorResponse = {
  error?: {
    code?: string;
    message?: string;
  };
};

type TokenResponse = {
  accessToken: string;
  refreshToken: string;
};

async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = await getRefreshToken();

  if (!refreshToken) {
    return null;
  }

  try {
    const response = await fetch(`${API_URL}/v1/auth/refresh`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Project-Key": PROJECT_KEY,
      },
      body: JSON.stringify({ refreshToken }),
    });

    if (!response.ok) {
      await clearTokens();
      return null;
    }

    const data: TokenResponse = await response.json();

    await saveTokens(data.accessToken, data.refreshToken);

    return data.accessToken;
  } catch {
    return null;
  }
}

async function sendRequest<T>(
  endpoint: string,
  options: ApiOptions,
  accessToken?: string,
): Promise<Response> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "X-Project-Key": PROJECT_KEY,
  };

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  return fetch(`${API_URL}${endpoint}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });
}

export async function apiRequest<T>(
  endpoint: string,
  options: ApiOptions = {},
): Promise<T> {
  let accessToken = options.accessToken;

  if (!accessToken) {
    accessToken = (await getAccessToken()) ?? undefined;
  }

  let response = await sendRequest<T>(endpoint, options, accessToken);

  if (response.status === 401 && options.retry !== false) {
    const errorData: ApiErrorResponse = await response.clone().json();

    if (errorData.error?.code === "TOKEN_EXPIRED") {
      const newAccessToken = await refreshAccessToken();

      if (newAccessToken) {
        response = await sendRequest<T>(
          endpoint,
          { ...options, retry: false },
          newAccessToken,
        );
      } else {
        await clearTokens();
      }
    }
  }

  const data = await response.json();

  if (!response.ok) {
    const errorData = data as ApiErrorResponse;
    throw new Error(errorData.error?.message ?? "Something went wrong.");
  }

  return data as T;
}
<<<<<<< HEAD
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
=======
import { API_URL, PROJECT_KEY } from "../config";
import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  saveTokens,
} from "./tokenStorage";

type ApiOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  accessToken?: string;
  retry?: boolean;
};

type ApiErrorResponse = {
  error?: {
    code?: string;
    message?: string;
  };
};

type TokenResponse = {
  accessToken: string;
  refreshToken: string;
};

async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = await getRefreshToken();

  if (!refreshToken) {
    return null;
  }

  try {
    const response = await fetch(`${API_URL}/v1/auth/refresh`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Project-Key": PROJECT_KEY,
      },
      body: JSON.stringify({ refreshToken }),
    });

    if (!response.ok) {
      await clearTokens();
      return null;
    }

    const data: TokenResponse = await response.json();

    await saveTokens(data.accessToken, data.refreshToken);

    return data.accessToken;
  } catch {
    return null;
  }
}

async function sendRequest<T>(
  endpoint: string,
  options: ApiOptions,
  accessToken?: string,
): Promise<Response> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "X-Project-Key": PROJECT_KEY,
  };

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  return fetch(`${API_URL}${endpoint}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });
}

export async function apiRequest<T>(
  endpoint: string,
  options: ApiOptions = {},
): Promise<T> {
  let accessToken = options.accessToken;

  if (!accessToken) {
    accessToken = (await getAccessToken()) ?? undefined;
  }

  let response = await sendRequest<T>(endpoint, options, accessToken);

  if (response.status === 401 && options.retry !== false) {
    const errorData: ApiErrorResponse = await response.clone().json();

    if (errorData.error?.code === "TOKEN_EXPIRED") {
      const newAccessToken = await refreshAccessToken();

      if (newAccessToken) {
        response = await sendRequest<T>(
          endpoint,
          { ...options, retry: false },
          newAccessToken,
        );
      } else {
        await clearTokens();
      }
    }
  }

  const data = await response.json();

  if (!response.ok) {
    const errorData = data as ApiErrorResponse;
    throw new Error(errorData.error?.message ?? "Something went wrong.");
  }

  return data as T;
}
>>>>>>> 357d620 (Integrate authentication API and session management)
