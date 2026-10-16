"use client";

import React from "react";

interface ProductFilterProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  showOnlyHalal: boolean;
  setShowOnlyHalal: (halal: boolean) => void;
}

const categories = ["Semua", "Dimsum", "Daging", "Ready-to-Heat", "Snack"];

export default function ProductFilter({
  selectedCategory,
  setSelectedCategory,
  showOnlyHalal,
  setShowOnlyHalal,
}: ProductFilterProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit">
      <h3 className="font-bold text-lg text-gray-900 mb-4 border-b pb-2">Filter Kategori</h3>
      
      <div className="space-y-3 mb-8">
        {categories.map((category) => (
          <label key={category} className="flex items-center space-x-3 cursor-pointer group">
            <input
              type="radio"
              name="category"
              className="form-radio h-5 w-5 text-red-600 border-gray-300 focus:ring-red-600 cursor-pointer"
              checked={selectedCategory === category}
              onChange={() => setSelectedCategory(category)}
            />
            <span className={`text-gray-700 group-hover:text-red-600 transition-colors ${selectedCategory === category ? 'font-semibold text-red-700' : ''}`}>
              {category}
            </span>
          </label>
        ))}
      </div>

      <h3 className="font-bold text-lg text-gray-900 mb-4 border-b pb-2">Sertifikasi</h3>
      <div className="space-y-3">
        <label className="flex items-center space-x-3 cursor-pointer group">
          <input
            type="checkbox"
            className="form-checkbox h-5 w-5 text-red-600 rounded border-gray-300 focus:ring-red-600 cursor-pointer"
            checked={showOnlyHalal}
            onChange={(e) => setShowOnlyHalal(e.target.checked)}
          />
          <span className="text-gray-700 group-hover:text-red-600 transition-colors">
            Hanya 100% Halal
          </span>
        </label>
      </div>
    </div>
  );
}
