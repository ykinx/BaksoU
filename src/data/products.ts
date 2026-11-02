export interface Product {
  id: string;
  name: string;
  price: number;
  category: "Bakso Kotak" | "Daging" | "Ready-to-Heat" | "Snack";
  shelfLife: string;
  halal: boolean;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "Bakso Biasa",
    price: 130000,
    category: "Ready-to-Heat",
    shelfLife: "Free Bumbu",
    halal: true,
  },
  {
    id: "p2",
    name: "Bakso Kotak",
    price: 150000,
    category: "Bakso Kotak",
    shelfLife: "Free Bumbu",
    halal: true,
  },
  {
    id: "p3",
    name: "Bakso Kelereng",
    price: 150000,
    category: "Snack",
    shelfLife: "Free Bumbu",
    halal: true,
  },
  {
    id: "p4",
    name: "Bakso Tahu",
    price: 80000,
    category: "Ready-to-Heat",
    shelfLife: "Tidak Termasuk Bumbu",
    halal: true,
  },
];
