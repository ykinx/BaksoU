"use client";

import React from "react";
import Image from "next/image";
import { ShoppingCart, Snowflake, CheckCircle } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  const { addToCart } = useCart();

  if (products.length === 0) {
    return (
      <div className="bg-white p-12 rounded-2xl text-center border border-gray-100 shadow-sm w-full">
        <p className="text-gray-500 text-lg">Maaf, tidak ada produk yang sesuai dengan filter Anda.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
      {products.map((product) => (
        <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col h-full">
          {/* Image Container */}
          <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
            {/* Shelf Life Badge */}
            <div className="absolute top-3 left-3 z-20 flex items-center gap-1 bg-blue-100 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-200 shadow-sm backdrop-blur-sm bg-opacity-90">
              <Snowflake className="h-3 w-3" />
              {product.shelfLife}
            </div>

            {/* Fallback pattern */}
            <div className="absolute inset-0 flex items-center justify-center bg-gray-200 text-gray-400 group-hover:scale-105 transition-transform duration-500">
              <span className="text-sm font-medium text-center px-4">{product.name}</span>
            </div>

            {product.image && (
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover relative z-10 group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            )}
            
            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 duration-300"></div>
          </div>
          
          {/* Content Container */}
          <div className="p-5 flex flex-col flex-grow">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">{product.category}</span>
              {product.halal && (
                <span className="flex items-center text-xs text-green-600 font-medium" title="100% Halal">
                  <CheckCircle className="h-3 w-3 mr-1" /> Halal
                </span>
              )}
            </div>
            
            <h3 className="font-bold text-gray-900 mb-2 leading-tight flex-grow">{product.name}</h3>
            
            <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
              <p className="text-lg font-extrabold text-sky-600">
                Rp {product.price.toLocaleString("id-ID")}
              </p>
              <button 
                onClick={addToCart}
                className="bg-sky-50 hover:bg-sky-600 text-sky-700 hover:text-white p-2.5 rounded-xl transition-colors duration-200 group/btn focus:ring-2 focus:ring-sky-400 outline-none"
                aria-label="Tambah ke Keranjang"
                title="Tambah ke Keranjang"
              >
                <ShoppingCart className="h-5 w-5 transform group-hover/btn:scale-110 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
