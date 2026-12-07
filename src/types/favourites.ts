export type Favourite = {
  id: string;
  listId: string;
  name: string;
  category: string;
  quantity: number;
  unitprice: number;
  price: number;
  image?: string;
  isPurchased: boolean;
};

export type FavouriteList = Favourite[];