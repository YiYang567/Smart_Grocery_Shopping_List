import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";

import { useAuth } from "../context/authContext";

type AccountScopedStorageResult<T> = {
  value: T;
  setValue: Dispatch<SetStateAction<T>>;
  isLoading: boolean;
  loadError: string | null;
  saveError: string | null;
  retryLoad: () => void;
  retrySave: () => void;
};

export function getAccountStorageKey(collection: string, userId: string | null) {
  const accountScope = userId
    ? `user-${encodeURIComponent(userId)}`
    : "guest";

  return `@group-8/${accountScope}/${collection}`;
}

export function useAccountScopedStorage<T>(
  collection: string,
  initialValue: T,
  parseStoredValue: (value: unknown) => T,
): AccountScopedStorageResult<T> {
  const { user, loading: authLoading } = useAuth();
  const storageKey = authLoading
    ? null
    : getAccountStorageKey(collection, user?.id ?? null);
  const storageKeyRef = useRef<string | null>(storageKey);
  storageKeyRef.current = storageKey;

  const [value, setValue] = useState(initialValue);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [loadFailure, setLoadFailure] = useState<{
    key: string;
    message: string;
  } | null>(null);
  const [saveFailure, setSaveFailure] = useState<{
    key: string;
    message: string;
  } | null>(null);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [saveAttempt, setSaveAttempt] = useState(0);
  const writeQueueRef = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    let isActive = true;

    if (!storageKey) {
      setLoadedKey(null);
      return () => {
        isActive = false;
      };
    }

    setLoadedKey(null);

    const loadValue = async () => {
      try {
        const storedValue = await AsyncStorage.getItem(storageKey);
        const nextValue =
          storedValue === null
            ? initialValue
            : parseStoredValue(JSON.parse(storedValue));

        if (isActive) {
          setValue(nextValue);
          setLoadedKey(storageKey);
          setLoadFailure(null);
        }
      } catch (error) {
        if (isActive) {
          setLoadFailure({
            key: storageKey,
            message:
              error instanceof Error
                ? `Unable to load saved data: ${error.message}`
                : "Unable to load saved data.",
          });
        }
      }
    };

    void loadValue();

    return () => {
      isActive = false;
    };
  }, [storageKey, initialValue, parseStoredValue, loadAttempt]);

  useEffect(() => {
    if (!storageKey || loadedKey !== storageKey) {
      return;
    }

    const serializedValue = JSON.stringify(value);
    const saveValue = writeQueueRef.current
      .catch(() => undefined)
      .then(async () => {
        try {
          await AsyncStorage.setItem(storageKey, serializedValue);
          if (storageKeyRef.current === storageKey) {
            setSaveFailure(null);
          }
        } catch (error) {
          if (storageKeyRef.current === storageKey) {
            setSaveFailure({
              key: storageKey,
              message:
                error instanceof Error
                  ? `Unable to save changes: ${error.message}`
                  : "Unable to save changes.",
            });
          }
        }
      });

    writeQueueRef.current = saveValue;
  }, [storageKey, loadedKey, value, saveAttempt]);

  const retryLoad = useCallback(() => {
    setLoadFailure(null);
    setLoadAttempt((attempt) => attempt + 1);
  }, []);

  const retrySave = useCallback(() => {
    setSaveAttempt((attempt) => attempt + 1);
  }, []);

  return {
    value,
    setValue,
    isLoading:
      authLoading || storageKey === null || loadedKey !== storageKey,
    loadError:
      loadFailure?.key === storageKey ? loadFailure.message : null,
    saveError:
      saveFailure?.key === storageKey ? saveFailure.message : null,
    retryLoad,
    retrySave,
  };
}
