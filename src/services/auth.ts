import { apiFetch, endSession, setSession } from "./api";

import type { Tokens } from "./tokenStorage";

export type User = {
  id: string;
  email: string;
  displayName: string;
  avatarUrl: string | null;
  bio: string | null;
  role: "admin" | "user";
  createdAt: string;
  updatedAt: string;
};

type AuthResponse = Tokens & {
  user: User;
};

export async function register(
  email: string,
  password: string,
  displayName: string
): Promise<User> {
  const response = await apiFetch<AuthResponse>(
    "/v1/auth/signup",
    {
      method: "POST",
      body: { email, password, displayName },
      auth: false,
    }
  );

  await setSession({
    accessToken: response.accessToken,
    refreshToken: response.refreshToken,
  });

  return response.user;
}

export async function login(
  email: string,
  password: string
): Promise<User> {
  const response = await apiFetch<AuthResponse>(
    "/v1/auth/login",
    {
      method: "POST",
      body: { email, password },
      auth: false,
    }
  );

  await setSession({
    accessToken: response.accessToken,
    refreshToken: response.refreshToken,
  });

  return response.user;
}

export async function getMe(): Promise<User> {
  return apiFetch<User>("/v1/users/me");
}

export async function logout() {
  await endSession();
}