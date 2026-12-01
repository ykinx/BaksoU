"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, Info } from "lucide-react";
import MobileTiltCardStack from "@/components/MobileTiltCardStack";
import { Product } from "@/data/products";

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="bg-white p-12 rounded-2xl text-center border border-gray-100 shadow-sm w-full">
        <p className="text-gray-500 text-lg">Belum ada produk frozen food untuk ditampilkan.</p>
      </div>
    );
  }

  const productCards = products.map((product, index) => {
    const accentBg = index === 0 ? "bg-green-600" : index === 1 ? "bg-blue-600" : index === 2 ? "bg-amber-400" : "bg-rose-500";
    const accentLightBg = index === 0 ? "bg-green-50" : index === 1 ? "bg-blue-50" : index === 2 ? "bg-amber-50" : "bg-rose-50";
    const accentText = index === 0 ? "text-green-700" : index === 1 ? "text-blue-700" : index === 2 ? "text-amber-700" : "text-rose-700";

    return (
      <div key={product.id} className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group">
        <div className="relative aspect-square w-full bg-slate-900 overflow-hidden flex items-center justify-center">
          <div className={`absolute top-4 left-4 z-30 ${accentBg} text-white text-xs font-bold px-3 py-1 rounded-full shadow-md`}>
            {product.category}
          </div>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent pointer-events-none"></div>
          <div className="absolute bottom-4 left-4 right-4 z-20">
            <h3 className="text-xl sm:text-2xl font-bold text-white drop-shadow-md">{product.name}</h3>
          </div>
        </div>

        <div className="p-5 sm:p-6 lg:p-8 grow flex flex-col">
          <p className="text-gray-600 mb-5 sm:mb-6">{product.description}</p>

          <div className="mb-6 grow">
            <h4 className="font-semibold text-gray-900 mb-3 border-b pb-2">Detail Produk:</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className={`h-4 w-4 mt-0.5 shrink-0 ${accentText}`} />
                <span>{product.shelfLife}</span>
              </li>
              {product.halal && (
                <li className="flex items-start gap-2">
                  <CheckCircle2 className={`h-4 w-4 mt-0.5 shrink-0 ${accentText}`} />
                  <span>100% Halal</span>
                </li>
              )}
            </ul>
          </div>

          <div className={`${accentLightBg} p-4 rounded-2xl mt-auto`}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Harga</span>
              <span className={`text-xs font-semibold bg-white px-2 py-1 rounded border flex items-center gap-1 ${accentText}`}>
                <Info className="h-3 w-3" />
              </span>
            </div>
            <div className={`text-xl sm:text-2xl font-extrabold ${accentText}`}>
              Rp {product.price.toLocaleString("id-ID")}
            </div>
          </div>
        </div>
      </div>
    );
  });

  return (
    <>
      <MobileTiltCardStack label="Menu frozen food">{productCards}</MobileTiltCardStack>
      <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8 items-stretch w-full">
        {productCards}
      </div>
    </>
  );
}
