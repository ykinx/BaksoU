"use client";

import React, { useState, useMemo } from "react";
import ProductFilter from "@/components/ProductFilter";
import ProductGrid from "@/components/ProductGrid";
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
    <div className="bg-sky-100 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Katalog <span className="text-red-600">Frozen Food</span>
          </h1>
          <p className="text-gray-600 max-w-3xl text-lg">
            Sajikan hidangan lezat dan higienis untuk keluarga dengan koleksi frozen food premium kami. Mudah disiapkan, bergizi, dan tahan lama.
          </p>
        </div>

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Sidebar Filter */}
          <aside className="w-full lg:w-1/4 shrink-0 sticky top-24">
            <ProductFilter 
              selectedCategory={selectedCategory} 
              setSelectedCategory={setSelectedCategory}
              showOnlyHalal={showOnlyHalal}
              setShowOnlyHalal={setShowOnlyHalal}
            />
          </aside>

          {/* Product Grid Area */}
          <main className="w-full lg:w-3/4">
            <div className="mb-6 flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <span className="text-gray-600 font-medium">
                Menampilkan <span className="text-red-600 font-bold">{filteredProducts.length}</span> produk
              </span>
            </div>
            
            <ProductGrid products={filteredProducts} />
          </main>

        </div>
      </div>
    </div>
  );
}
