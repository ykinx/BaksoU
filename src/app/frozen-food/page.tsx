"use client";

import React, { useState, useMemo } from "react";
import ProductFilter from "@/components/ProductFilter";
import ProductGrid from "@/components/ProductGrid";
import FrozenFoodForm from "@/components/FrozenFoodForm";
import { products } from "@/data/products";

export default function FrozenFoodCatalog() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [showOnlyHalal, setShowOnlyHalal] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchCategory = selectedCategory === "Semua" || product.category === selectedCategory;
      const matchHalal = !showOnlyHalal || product.halal === true;
      return matchCategory && matchHalal;
    });
  }, [selectedCategory, showOnlyHalal]);

  return (
    <div className="bg-amber-100 min-h-screen">
      <section className="bg-amber-200 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
            Katalog Frozen Food
          </h1>
          <p className="text-gray-800 text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Sajikan hidangan lezat dan higienis untuk keluarga dengan koleksi frozen food premium BAKSO UDA. Mudah disiapkan dan praktis untuk stok di rumah.
          </p>
        </div>
      </section>

      <section className="py-20 -mt-8" id="katalog">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Pilihan Frozen Food</h2>
            <div className="h-1.5 w-24 bg-red-600 mx-auto rounded-full"></div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <aside className="w-full lg:w-1/4 shrink-0">
              <ProductFilter
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                showOnlyHalal={showOnlyHalal}
                setShowOnlyHalal={setShowOnlyHalal}
              />
            </aside>

            <main className="w-full lg:w-3/4">
              <div className="mb-6 flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <span className="text-gray-700 font-medium">
                  Menampilkan <span className="text-red-600 font-bold">{filteredProducts.length}</span> produk
                </span>
              </div>
              <ProductGrid products={filteredProducts} />
            </main>
          </div>
        </div>
      </section>

      <section id="form-pemesanan" className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FrozenFoodForm />
        </div>
      </section>
    </div>
  );
}
