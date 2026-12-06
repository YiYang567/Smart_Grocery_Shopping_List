import { apiRequest } from "./api";
import type { User } from "./auth";

export type UserProfileChanges = Partial<Pick<User, "displayName" | "email">>;

export async function getCurrentUser(): Promise<User> {
  return apiRequest<User>("/v1/users/me");
}

export async function updateCurrentUser(
  changes: UserProfileChanges,
): Promise<User> {
  if (Object.keys(changes).length === 0) {
    throw new Error("Provide at least one profile field to update.");
  }

  return apiRequest<User>("/v1/users/me", {
    method: "PATCH",
    body: changes,
  });
}
