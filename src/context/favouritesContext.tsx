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

type FavouriteInput = Omit<Favourite, "id">;
type FavouriteUpdates = Partial<FavouriteInput>;

type FavouritesContextType = {
  favourites: Favourite[];
  favouriteIds: string[];
  isLoading: boolean;
  loadError: string | null;
  addFavourite: (item: FavouriteInput) => Promise<void>;
  updateFavourite: (id: string, updates: FavouriteUpdates) => Promise<void>;
  removeFavourite: (id: string) => Promise<void>;
  isFavourite: (itemId: string) => boolean;
};

const STORAGE_KEY = "@group-8/favourites";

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
  const [favourites, setFavourites] = useState<Favourite[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const favouritesRef = useRef<Favourite[]>([]);
  const mutationQueueRef = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    let isActive = true;

    const loadFavourites = async () => {
      try {
        const storedValue = await AsyncStorage.getItem(STORAGE_KEY);
        const parsedValue: unknown = storedValue ? JSON.parse(storedValue) : [];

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

        if (
          storedValue &&
          JSON.stringify(parsedValue) !== JSON.stringify(validFavourites)
        ) {
          await AsyncStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(validFavourites),
          );
        }

        if (isActive) {
          favouritesRef.current = validFavourites;
          setFavourites(validFavourites);
        }
      } catch (error) {
        if (isActive) {
          setLoadError(
            error instanceof Error
              ? `Unable to load favourites: ${error.message}`
              : "Unable to load favourites.",
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void loadFavourites();

    return () => {
      isActive = false;
    };
  }, []);

  const mutateFavourites = (update: (current: Favourite[]) => Favourite[]) => {
    const operation = mutationQueueRef.current.then(async () => {
      const nextFavourites = update(favouritesRef.current);
      if (nextFavourites === favouritesRef.current) {
        return;
      }

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextFavourites));
      favouritesRef.current = nextFavourites;
      setFavourites(nextFavourites);
    });

    mutationQueueRef.current = operation.then(
      () => undefined,
      () => undefined,
    );

    return operation;
  };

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

  return (
    <FavouriteContext.Provider
      value={{
        favourites,
        favouriteIds,
        isLoading,
        loadError,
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
