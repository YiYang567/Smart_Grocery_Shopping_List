import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

export type Tokens = {
  accessToken: string;
  refreshToken: string;
};

const ACCESS_KEY = "auth.accessToken";
const REFRESH_KEY = "auth.refreshToken";

const isWeb = Platform.OS === "web";
const memory = new Map<string, string>();

async function setItem(key: string, value: string) {
  if (isWeb) {
    memory.set(key, value);
  } else {
    await SecureStore.setItemAsync(key, value);
  }
}

async function getItem(key: string): Promise<string | null> {
  if (isWeb) {
    return memory.get(key) ?? null;
  }

  return SecureStore.getItemAsync(key);
}

async function deleteItem(key: string) {
  if (isWeb) {
    memory.delete(key);
  } else {
    await SecureStore.deleteItemAsync(key);
  }
}

export async function saveTokens(tokens: Tokens) {
  await setItem(ACCESS_KEY, tokens.accessToken);
  await setItem(REFRESH_KEY, tokens.refreshToken);
}

export async function loadTokens(): Promise<Tokens | null> {
  const accessToken = await getItem(ACCESS_KEY);
  const refreshToken = await getItem(REFRESH_KEY);

  if (!accessToken || !refreshToken) {
    return null;
  }

  return { accessToken, refreshToken };
}

export async function clearTokens() {
  await deleteItem(ACCESS_KEY);
  await deleteItem(REFRESH_KEY);
}