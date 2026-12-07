import { createContext, useContext, useState, type ReactNode } from "react";
import type { ImageSourcePropType } from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect } from "react";
import { ITEMS_CATALOG } from "../data/items";
import type {
  ShoppingItemData,
  ShoppingItemInput,
} from "../types/shoppingItem";

import { useAccountScopedStorage } from "../hooks/useAccountScopedStorage";

type ShoppingItemsContextType = {
  items: ShoppingItemData[];
  isLoading: boolean;
  loadError: string | null;
  saveError: string | null;
  retryLoad: () => void;
  retrySave: () => void;
  addItem: (input: ShoppingItemInput) => void;
  updateItem: (id: string, input: ShoppingItemInput) => void;
  updateItemImage: (id: string, image: ImageSourcePropType) => void;
  deleteItem: (id: string) => void;
  togglePurchased: (id: string) => void;
};

const ShoppingItemsContext = createContext<ShoppingItemsContextType | null>(
  null,
);

const getCatalogImage = (id: string) =>
  ITEMS_CATALOG.find((product) => product.id === id)?.image;

const INITIAL_ITEMS: ShoppingItemData[] = [
  {
    id: "test-1",
    listId: "test",
    name: "Semi-skimmed milk",
    quantity: 2,
    category: "Dairy",
    unitPrice: 2.99,
    estimatedPrice: 5.98,
    image: getCatalogImage("milk"),
    isPurchased: false,
  },
  {
    id: "test-2",
    listId: "test",
    name: "Wheat toast",
    quantity: 1,
    category: "Bakery",
    unitPrice: 3.49,
    estimatedPrice: 3.49,
    image: getCatalogImage("bread"),
    isPurchased: true,
  },
  {
    id: "weekly-1",
    listId: "1",
    name: "Semi-skimmed milk",
    quantity: 2,
    category: "Dairy",
    unitPrice: 2.99,
    estimatedPrice: 5.98,
    image: getCatalogImage("milk"),
    isPurchased: false,
  },
  {
    id: "weekly-2",
    listId: "1",
    name: "Wheat toast",
    quantity: 1,
    category: "Bakery",
    unitPrice: 3.49,
    estimatedPrice: 3.49,
    image: getCatalogImage("bread"),
    isPurchased: true,
  },
  {
    id: "weekend-1",
    listId: "2",
    name: "Salmon",
    quantity: 1,
    category: "Seafood",
    unitPrice: 12.5,
    estimatedPrice: 12.5,
    image: getCatalogImage("fish"),
    isPurchased: false,
  },
];
const STORAGE_KEY = "@shopping_items";

function isShoppingItem(value: unknown): value is ShoppingItemData {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  return (
    "id" in value &&
    typeof value.id === "string" &&
    "listId" in value &&
    typeof value.listId === "string" &&
    "name" in value &&
    typeof value.name === "string" &&
    "quantity" in value &&
    typeof value.quantity === "number" &&
    Number.isFinite(value.quantity) &&
    "category" in value &&
    typeof value.category === "string" &&
    "unitPrice" in value &&
    typeof value.unitPrice === "number" &&
    Number.isFinite(value.unitPrice) &&
    "estimatedPrice" in value &&
    typeof value.estimatedPrice === "number" &&
    Number.isFinite(value.estimatedPrice) &&
    "isPurchased" in value &&
    typeof value.isPurchased === "boolean" &&
    (!("image" in value) ||
      typeof value.image === "number" ||
      (typeof value.image === "object" && value.image !== null))
  );
}

function parseShoppingItems(value: unknown): ShoppingItemData[] {
  if (!Array.isArray(value) || !value.every(isShoppingItem)) {
    throw new Error("Stored shopping items have an invalid format.");
  }

  return value;
}

export function ShoppingItemsProvider({ children }: { children: ReactNode }) {
  const {
    value: items,
    setValue: setItems,
    isLoading,
    loadError,
    saveError,
    retryLoad,
    retrySave,
  } = useAccountScopedStorage(
    "shopping-items",
    INITIAL_ITEMS,
    parseShoppingItems,
  );

  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved shopping items when the app starts
  useEffect(() => {
    const loadItems = async () => {
      try {
        const savedItems = await AsyncStorage.getItem(STORAGE_KEY);

        if (savedItems !== null) {
          setItems(JSON.parse(savedItems) as ShoppingItemData[]);
        }
      } catch (error) {
        console.error("Failed to load shopping items:", error);
      } finally {
        setIsLoaded(true);
      }
    };

    loadItems();
  }, []);

  // Save shopping items whenever they change
  useEffect(() => {
    if (!isLoaded) return;

    const saveItems = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch (error) {
        console.error("Failed to save shopping items:", error);
      }
    };

    saveItems();
  }, [items, isLoaded]);

  const addItem = (input: ShoppingItemInput) => {
    const newItem: ShoppingItemData = {
      ...input,
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      isPurchased: false,
    };

    setItems((current) => [...current, newItem]);
  };

  const updateItem = (id: string, input: ShoppingItemInput) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, ...input } : item)),
    );
  };

  const updateItemImage = (id: string, image: ImageSourcePropType) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, image } : item)),
    );
  };

  const deleteItem = (id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  };

  const togglePurchased = (id: string) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, isPurchased: !item.isPurchased } : item,
      ),
    );
  };

  return (
    <ShoppingItemsContext.Provider
      value={{
        items,
        isLoading,
        loadError,
        saveError,
        retryLoad,
        retrySave,
        addItem,
        updateItem,
        updateItemImage,
        deleteItem,
        togglePurchased,
      }}
    >
      {isLoaded ? children : null}
    </ShoppingItemsContext.Provider>
  );
}

export function useShoppingItems() {
  const context = useContext(ShoppingItemsContext);

  if (!context) {
    throw new Error(
      "useShoppingItems must be used within ShoppingItemsProvider",
    );
  }

  return context;
}
