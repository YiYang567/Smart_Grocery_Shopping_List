export type ShoppingItemData = {
  id: string;
  listId: string;
  name: string;
  quantity: number;
  category: string;
  unitPrice: number;
  estimatedPrice: number; // Subtotal for the entered quantity
  image?: number;
  isPurchased: boolean;
};

export type ShoppingItemInput = Omit<ShoppingItemData, "id" | "isPurchased">;
