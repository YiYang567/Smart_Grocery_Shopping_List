import { apiRequest } from "./api";
import type { User } from "./authService";

export async function getCurrentUser(): Promise<User> {
  return apiRequest<User>("/v1/users/me");
}

export async function updateCurrentUser(
  displayName: string,
  bio: string | null,
): Promise<User> {
  return apiRequest<User>("/v1/users/me", {
    method: "PATCH",
    body: {
      displayName,
      bio,
    },
  });
}
