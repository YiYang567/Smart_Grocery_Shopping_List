import { apiRequest } from "./api";
import { clearTokens, saveTokens } from "./tokenStorage";

export type User = {
  id: string;
  email: string;
  displayName: string;
  avatarUrl: string | null;
  bio: string | null;
  role: string;
  createdAt: string;
  updatedAt: string;
};

type AuthResponse = {
  user: User;
  accessToken: string;
  refreshToken: string;
};

// Register a new user
export async function register(
  displayName: string,
  email: string,
  password: string,
): Promise<User> {
  const result = await apiRequest<AuthResponse>("/v1/auth/signup", {
    method: "POST",
    body: {
      displayName,
      email,
      password,
    },
  });

  await saveTokens(result.accessToken, result.refreshToken);

  return result.user;
}

// Log in an existing user
export async function login(email: string, password: string): Promise<User> {
  const result = await apiRequest<AuthResponse>("/v1/auth/login", {
    method: "POST",
    body: {
      email,
      password,
    },
  });

  await saveTokens(result.accessToken, result.refreshToken);

  return result.user;
}

// Log out and clear local tokens
export async function logout(): Promise<void> {
  await clearTokens();
}
