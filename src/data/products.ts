export interface Product {
  id: string;
  name: string;
  price: number;
  category: "Dimsum" | "Daging" | "Ready-to-Heat" | "Snack";
  image?: string;
  shelfLife: string;
  halal: boolean;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "Bakso Sapi Urat Spesial",
    price: 45000,
    category: "Ready-to-Heat",
    image: "/images/products/bakso-urat.jpg",
    shelfLife: "Freezer 6 Bulan",
    halal: true,
  },
  {
    id: "p2",
    name: "Dimsum Ayam Udang (Isi 10)",
    price: 35000,
    category: "Dimsum",
    image: "/images/products/dimsum.jpg",
    shelfLife: "Freezer 3 Bulan",
    halal: true,
  },
  {
    id: "p3",
    name: "Nugget Ayam Premium",
    price: 40000,
    category: "Snack",
    image: "/images/products/nugget.jpg",
    shelfLife: "Freezer 6 Bulan",
    halal: true,
  },
  {
    id: "p4",
    name: "Sosis Sapi Bratwurst",
    price: 50000,
    category: "Ready-to-Heat",
    shelfLife: "Freezer 4 Bulan",
    halal: true,
  },
  {
    id: "p5",
    name: "Daging Slice Yakiniku 500gr",
    price: 75000,
    category: "Daging",
    image: "/images/products/daging-slice.jpg",
    shelfLife: "Freezer 6 Bulan",
    halal: true,
  },
  {
    id: "p6",
    name: "Gyoza Ayam (Isi 12)",
    price: 32000,
    category: "Dimsum",
    image: "/images/products/gyoza.jpg",
    shelfLife: "Freezer 3 Bulan",
    halal: true,
  },
  {
    id: "p7",
    name: "Kentang Goreng Shoestring 1kg",
    price: 38000,
    category: "Snack",
    image: "/images/products/kentang.jpg",
    shelfLife: "Freezer 12 Bulan",
    halal: true,
  },
  {
    id: "p8",
    name: "Chicken Katsu",
    price: 42000,
    category: "Ready-to-Heat",
    image: "/images/products/katsu.jpg",
    shelfLife: "Freezer 5 Bulan",
    halal: true,
  },
];
