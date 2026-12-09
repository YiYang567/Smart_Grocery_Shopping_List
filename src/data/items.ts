export type ItemsCatalogItem = {
  id: string;
  name: string;
  category: string;
  unitPrice: number;
  image: number;
};

export const ITEMS_CATALOG: ItemsCatalogItem[] = [
  {
    id: "milk",
    name: "Milk",
    category: "Dairy",
    unitPrice: 1.29,
    image: require("../../assets/images/items/milk.png"),
  },
  {
    id: "bread",
    name: "Bread",
    category: "Bakery",
    unitPrice: 2.49,
    image: require("../../assets/images/items/bread.png"),
  },
  {
    id: "apples",
    name: "Apples",
    category: "Fruits",
    unitPrice: 2.99,
    image: require("../../assets/images/items/apple.png"),
  },
  {
    id: "bananas",
    name: "Bananas",
    category: "Fruits",
    unitPrice: 2.49,
    image: require("../../assets/images/items/banana.png"),
  },
  {
    id: "cheese",
    name: "Cheese",
    category: "Dairy",
    unitPrice: 3.99,
    image: require("../../assets/images/items/cheese.png"),
  },
  {
    id: "broccoli",
    name: "Broccoli",
    category: "Vegetables",
    unitPrice: 1.99,
    image: require("../../assets/images/items/broccoli.png"),
  },
  {
    id: "avocado",
    name: "Avocado",
    category: "Fruits",
    unitPrice: 1.79,
    image: require("../../assets/images/items/avocado.png"),
  },
  {
    id: "fish",
    name: "Fish",
    category: "Meat & Fish",
    unitPrice: 7.99,
    image: require("../../assets/images/items/fish.png"),
  },
  {
    id: "eggs",
    name: "Eggs",
    category: "Dairy",
    unitPrice: 2.49,
    image: require("../../assets/images/items/eggs.png"),
  },
  {
    id: "carrot",
    name: "Carrots",
    category: "Vegetables",
    unitPrice: 1.49,
    image: require("../../assets/images/items/carrot.png"),
  },
  {
    id: "cabbage",
    name: "Cabbage",
    category: "Vegetables",
    unitPrice: 1.99,
    image: require("../../assets/images/items/cabbage.png"),
  },
  {
    id: "butter",
    name: "Butter",
    category: "Dairy",
    unitPrice: 2.29,
    image: require("../../assets/images/items/butter.png"),
  },
  {
    id: "mango",
    name: "Mango",
    category: "Fruits",
    unitPrice: 1.99,
    image: require("../../assets/images/items/mango.png"),
  },
  {
    id: "ice-cream",
    name: "Ice Cream",
    category: "Frozen Foods",
    unitPrice: 4.49,
    image: require("../../assets/images/items/icecream.png"),
  },
  {
    id: "ginger",
    name: "Ginger",
    category: "Vegetables",
    unitPrice: 1.25,
    image: require("../../assets/images/items/ginger.png"),
  },
  {
    id: "meat",
    name: "Meat",
    category: "Meat & Fish",
    unitPrice: 8.99,
    image: require("../../assets/images/items/meat.png"),
  },
  {
    id: "pizza",
    name: "Pizza",
    category: "Frozen Foods",
    unitPrice: 5.99,
    image: require("../../assets/images/items/pizza.png"),
  },
  {
    id: "tomatoes",
    name: "Tomatoes",
    category: "Vegetables",
    unitPrice: 2.99,
    image: require("../../assets/images/items/tomato.png"),
  },
  {
    id: "strawberries",
    name: "Strawberries",
    category: "Fruits",
    unitPrice: 3.49,
    image: require("../../assets/images/items/strawberry.png"),
  },
  {
    id: "potatoes",
    name: "Potatoes",
    category: "Vegetables",
    unitPrice: 2.99,
    image: require("../../assets/images/items/potatoes.png"),
  },
];
