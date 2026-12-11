"use client";

import React from "react";
import ProductGrid from "@/components/ProductGrid";
import FrozenFoodForm from "@/components/FrozenFoodForm";
import { products } from "@/data/products";

export default function FrozenFoodCatalog() {
  return (
    <div className="bg-blue-100 min-h-screen">
      <section className="bg-blue-300 py-14 sm:py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mb-5 sm:mb-6">
            Katalog Frozen Food
          </h1>
          <p className="text-gray-800 text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Sajikan hidangan lezat dan higienis untuk keluarga dengan koleksi frozen food premium BAKSO UDA. Mudah disiapkan dan praktis untuk stok di rumah.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 -mt-6 sm:-mt-8" id="katalog">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Pilihan Frozen Food</h2>
            <div className="h-1.5 w-24 bg-red-600 mx-auto rounded-full"></div>
          </div>

          <ProductGrid products={products} />
        </div>
      </section>

      <section id="form-pemesanan" className="py-6 sm:py-16 md:py-20 bg-[#faf8f5] border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          <FrozenFoodForm />
        </div>
      </section>
    </div>
  );
}
