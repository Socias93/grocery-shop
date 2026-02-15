import { Category, getCategories } from "./fakeCategoryService";

interface Grocery {
  _id: string;
  name: string;
  category: Category;
  numberInStock: number;
  price: number;
  isFavored?: boolean;
}

interface GroceryFormData {
  _id?: string;
  name: string;
  categoryId: string;
  numberInStock: number;
  price: number;
}

const groceries: Grocery[] = [
  {
    _id: "g1",
    name: "Milk",
    category: { _id: "c1", name: "Dairy" },
    numberInStock: 12,
    price: 18,
  },
  {
    _id: "g2",
    name: "Cheddar Cheese",
    category: { _id: "c1", name: "Dairy" },
    numberInStock: 6,
    price: 35,
  },
  {
    _id: "g3",
    name: "Whole Wheat Bread",
    category: { _id: "c2", name: "Bakery" },
    numberInStock: 10,
    price: 22,
  },
  {
    _id: "g4",
    name: "Croissant",
    category: { _id: "c2", name: "Bakery" },
    numberInStock: 8,
    price: 15,
  },
  {
    _id: "g5",
    name: "Tomatoes",
    category: { _id: "c3", name: "Produce" },
    numberInStock: 20,
    price: 12,
  },
  {
    _id: "g6",
    name: "Bananas",
    category: { _id: "c3", name: "Produce" },
    numberInStock: 25,
    price: 10,
  },
  {
    _id: "g7",
    name: "Chicken Breast",
    category: { _id: "c4", name: "Meat" },
    numberInStock: 5,
    price: 79,
  },
  {
    _id: "g8",
    name: "Ground Beef",
    category: { _id: "c4", name: "Meat" },
    numberInStock: 7,
    price: 89,
  },
  {
    _id: "g9",
    name: "Orange Juice",
    category: { _id: "c5", name: "Beverages" },
    numberInStock: 14,
    price: 25,
  },
  {
    _id: "g10",
    name: "Sparkling Water",
    category: { _id: "c5", name: "Beverages" },
    numberInStock: 18,
    price: 9,
  },
  {
    _id: "g11",
    name: "Frozen Pizza",
    category: { _id: "c6", name: "Frozen" },
    numberInStock: 9,
    price: 45,
  },
  {
    _id: "g12",
    name: "Ice Cream",
    category: { _id: "c6", name: "Frozen" },
    numberInStock: 11,
    price: 30,
  },
];

export function getGroceries() {
  return groceries;
}

export function getGrocery(id: string) {
  return groceries.find((item) => item._id === id);
}

export function saveGrocery(data: GroceryFormData) {
  const categoryInDb = getCategories().find(
    (category) => category._id === data.categoryId,
  );

  if (!categoryInDb) throw new Error("Category was not found");

  const groceryInDb =
    groceries.find((g) => g._id === data._id) || ({} as Grocery);

  groceryInDb.name = data.name;
  groceryInDb.category = categoryInDb;
  groceryInDb.numberInStock = data.numberInStock;
  groceryInDb.price = data.price;

  if (!groceryInDb._id) {
    groceryInDb._id = Date.now().toString();
    groceries.push(groceryInDb);
  }

  return groceryInDb;
}

export function deleteGrocery(id: string) {
  const groceryInDb = groceries.find((g) => g._id === id);

  if (groceryInDb) groceries.splice(groceries.indexOf(groceryInDb), 1);

  return groceryInDb;
}
