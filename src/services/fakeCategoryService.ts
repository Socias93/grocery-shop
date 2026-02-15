export interface Category {
  _id: string;
  name: string;
}

const categories: Category[] = [
  { _id: "c1", name: "Dairy" },
  { _id: "c2", name: "Bakery" },
  { _id: "c3", name: "Produce" },
  { _id: "c4", name: "Meat" },
  { _id: "c5", name: "Beverages" },
  { _id: "c6", name: "Frozen" },
];

export function getCategories() {
  return categories;
}
