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
