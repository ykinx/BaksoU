export interface Product {
  id: string;
  image: string;
  name: string;
  description: string;
  price: number;
  category: "Bakso Kotak" | "Bakso Tahu" | "Bakso Biasa" | "Bakso Kelereng";
  shelfLife: string;
  halal: boolean;
}

export const products: Product[] = [
  {
    id: "p1",
    image: "/images/baksobiasa.jpeg",
    name: "Bakso Biasa",
    description:
      "Bakso sapi berbentuk bulat dengan ukuran standar seperti bakso pada umumnya. Dibuat dari adonan daging sapi dan dikemas dalam bentuk frozen food, berisi 50 biji. Setiap pembelian mendapatkan bumbu kuah gratis, sehingga praktis disimpan dan dimasak.",
    price: 130000,
    category: "Bakso Biasa",
    shelfLife: "Free Bumbu",
    halal: true,
  },
  {
    id: "p2",
    image: "/images/baksokotak.jpeg",
    name: "Bakso Kotak",
    description:
      "Bakso sapi berbentuk kotak yang memberikan variasi tampilan berbeda. Dikemas dalam plastik, berisi 100 biji per bungkus. Setiap pembelian mendapatkan bumbu kuah gratis. Cocok sebagai campuran sayuran, seperti sup dan capcay.",
    price: 150000,
    category: "Bakso Kotak",
    shelfLife: "Free Bumbu",
    halal: true,
  },
  {
    id: "p3",
    image: "/images/baksokelereng.jpeg",
    name: "Bakso Kelereng",
    description:
      "Bakso sapi berbentuk bulat kecil menyerupai kelereng. Dikemas dalam plastik, berisi 150 biji per bungkus. Setiap pembelian mendapatkan bumbu kuah bakso gratis, sehingga praktis untuk disajikan.",
    price: 150000,
    category: "Bakso Kelereng",
    shelfLife: "Free Bumbu",
    halal: true,
  },
  {
    id: "p4",
    image: "/images/baksotahu.jpeg",
    name: "Bakso Tahu",
    description:
      "Olahan tahu yang diisi dengan adonan bakso sapi. Dikemas dalam bentuk frozen food, berisi 50 biji per bungkus. Pilihan praktis bagi yang menyukai perpaduan tahu dan daging bakso, serta mudah disimpan dan diolah kapan saja.",
    price: 80000,
    category: "Bakso Tahu",
    shelfLife: "Tidak Termasuk Bumbu",
    halal: true,
  },
];
