import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import type { Favourite } from "../types/favourites";
import { getAccountStorageKey } from "../hooks/useAccountScopedStorage";
import { useAuth } from "./authContext";

type FavouriteInput = Omit<Favourite, "id">;
type FavouriteUpdates = Partial<FavouriteInput>;

type FavouritesContextType = {
  favourites: Favourite[];
  favouriteIds: string[];
  isLoading: boolean;
  loadError: string | null;
  saveError: string | null;
  retryLoad: () => void;
  addFavourite: (item: FavouriteInput) => Promise<void>;
  updateFavourite: (id: string, updates: FavouriteUpdates) => Promise<void>;
  removeFavourite: (id: string) => Promise<void>;
  isFavourite: (itemId: string) => boolean;
};

const LEGACY_STORAGE_KEY = "@group-8/favourites";

const FavouriteContext = createContext<FavouritesContextType | null>(null);

function normalizeFavourite(value: unknown): Favourite | null {
  if (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "name" in value &&
    typeof value.name === "string" &&
    "category" in value &&
    typeof value.category === "string"
  ) {
    const storedPrice =
      "unitprice" in value &&
      typeof value.unitprice === "number" &&
      Number.isFinite(value.unitprice) &&
      value.unitprice >= 0
        ? value.unitprice
        : "price" in value &&
            typeof value.price === "number" &&
            Number.isFinite(value.price) &&
            value.price >= 0
          ? value.price
          : null;

    if (storedPrice === null) {
      return null;
    }

    return {
      id: value.id,
      listId:
        "listId" in value && typeof value.listId === "string"
          ? value.listId
          : "",
      name: value.name,
      category: value.category,
      quantity:
        "quantity" in value &&
        typeof value.quantity === "number" &&
        Number.isFinite(value.quantity) &&
        value.quantity > 0
          ? value.quantity
          : 1,
      unitprice: storedPrice,
      price:
        "price" in value &&
        typeof value.price === "number" &&
        Number.isFinite(value.price)
          ? value.price
          : storedPrice,
      ...("image" in value && typeof value.image === "string"
        ? { image: value.image }
        : {}),
      isPurchased:
        "isPurchased" in value && typeof value.isPurchased === "boolean"
          ? value.isPurchased
          : false,
    };
  }

  return null;
}

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const userId = user?.id ?? null;
  const storageKey = authLoading
    ? null
    : getAccountStorageKey("favourites", userId);
  const [favourites, setFavourites] = useState<Favourite[]>([]);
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
  const favouritesRef = useRef<Favourite[]>([]);
  const activeStorageKeyRef = useRef<string | null>(null);
  const mutationQueueRef = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    let isActive = true;
    activeStorageKeyRef.current = null;
    favouritesRef.current = [];
    setFavourites([]);
    setLoadedKey(null);

    const loadFavourites = async () => {
      if (!storageKey) {
        return;
      }

      try {
        let storedValue = await AsyncStorage.getItem(storageKey);
        let migratingLegacyFavourites = false;

        if (storedValue === null && userId === null) {
          storedValue = await AsyncStorage.getItem(LEGACY_STORAGE_KEY);
          migratingLegacyFavourites = storedValue !== null;
        }

        const parsedValue: unknown =
          storedValue === null ? [] : JSON.parse(storedValue);

        if (!Array.isArray(parsedValue)) {
          throw new Error("Stored favourites have an invalid format.");
        }

        const normalizedFavourites = parsedValue.map(normalizeFavourite);
        if (normalizedFavourites.some((item) => item === null)) {
          throw new Error("Stored favourites have an invalid format.");
        }
        const validFavourites = normalizedFavourites.filter(
          (item): item is Favourite => item !== null,
        );

        if (storedValue !== null) {
          if (
            migratingLegacyFavourites ||
            JSON.stringify(parsedValue) !== JSON.stringify(validFavourites)
          ) {
            await AsyncStorage.setItem(
              storageKey,
              JSON.stringify(validFavourites),
            );
          }
          if (migratingLegacyFavourites) {
            await AsyncStorage.removeItem(LEGACY_STORAGE_KEY);
          }
        }

        if (isActive) {
          activeStorageKeyRef.current = storageKey;
          favouritesRef.current = validFavourites;
          setFavourites(validFavourites);
          setLoadedKey(storageKey);
          setLoadFailure(null);
        }
      } catch (error) {
        if (isActive) {
          setLoadFailure({
            key: storageKey,
            message:
              error instanceof Error
                ? `Unable to load favourites: ${error.message}`
                : "Unable to load favourites.",
          });
        }
      }
    };

    void loadFavourites();

    return () => {
      isActive = false;
    };
  }, [storageKey, userId, loadAttempt]);

  const mutateFavourites = (update: (current: Favourite[]) => Favourite[]) => {
    const storageKeyAtCall = activeStorageKeyRef.current;
    if (!storageKeyAtCall) {
      return Promise.reject(new Error("Favourites are still loading."));
    }

    const operation = mutationQueueRef.current.then(async () => {
      if (activeStorageKeyRef.current !== storageKeyAtCall) {
        throw new Error("The active account changed before saving favourites.");
      }

      const nextFavourites = update(favouritesRef.current);
      if (nextFavourites === favouritesRef.current) {
        return;
      }

      try {
        await AsyncStorage.setItem(
          storageKeyAtCall,
          JSON.stringify(nextFavourites),
        );
        if (activeStorageKeyRef.current === storageKeyAtCall) {
          favouritesRef.current = nextFavourites;
          setFavourites(nextFavourites);
          setSaveFailure(null);
        }
      } catch (error) {
        if (activeStorageKeyRef.current === storageKeyAtCall) {
          setSaveFailure({
            key: storageKeyAtCall,
            message:
              error instanceof Error
                ? `Unable to save favourites: ${error.message}`
                : "Unable to save favourites.",
          });
        }
        throw error;
      }
    });

    mutationQueueRef.current = operation.then(
      () => undefined,
      () => undefined,
    );

    return operation;
  };

  const isLoading =
    authLoading || storageKey === null || loadedKey !== storageKey;
  const loadError =
    loadFailure?.key === storageKey ? loadFailure.message : null;
  const saveError =
    saveFailure?.key === storageKey ? saveFailure.message : null;

  const ensureLoaded = () => {
    if (isLoading) {
      throw new Error("Favourites are still loading.");
    }
    if (loadError) {
      throw new Error(loadError);
    }
  };

  const addFavourite = async (item: FavouriteInput) => {
    ensureLoaded();

    const favourite: Favourite = {
      ...item,
      id: `favourite-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    };

    await mutateFavourites((current) =>
      current.some((existing) => existing.id === favourite.id)
        ? current
        : [...current, favourite],
    );
  };

  const updateFavourite = async (id: string, updates: FavouriteUpdates) => {
    ensureLoaded();

    await mutateFavourites((current) => {
      if (!current.some((item) => item.id === id)) {
        return current;
      }
      return current.map((item) =>
        item.id === id ? { ...item, ...updates } : item,
      );
    });
  };

  const removeFavourite = async (id: string) => {
    ensureLoaded();

    await mutateFavourites((current) => {
      const next = current.filter((item) => item.id !== id);
      return next.length === current.length ? current : next;
    });
  };

  const favouriteIds = useMemo(
    () => favourites.map((item) => item.id),
    [favourites],
  );

  const isFavourite = (itemId: string) => favouriteIds.includes(itemId);
  const retryLoad = () => {
    setLoadFailure(null);
    setLoadAttempt((attempt) => attempt + 1);
  };

  return (
    <FavouriteContext.Provider
      value={{
        favourites,
        favouriteIds,
        isLoading,
        loadError,
        saveError,
        retryLoad,
        addFavourite,
        updateFavourite,
        removeFavourite,
        isFavourite,
      }}
    >
      {children}
    </FavouriteContext.Provider>
  );
}

export function useFavourites() {
  const context = useContext(FavouriteContext);

  if (!context) {
    throw new Error("useFavourites must be used within FavouritesProvider");
  }

  return context;
}
