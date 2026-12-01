"use client";

import Image from "next/image";
import Link from "next/link";
import { Leaf, ShieldCheck, Truck, ChevronRight, Star } from "lucide-react";

// Dummy data for Best Sellers
const bestSellers = [
  {
    id: 1,
    name: "Bakso Sapi Urat Spesial",
    price: "Rp 45.000",
    rating: 4.9,
    reviews: 128,
    image: "/images/products/bakso-urat.jpg",
    badge: "Terlaris"
  },
  {
    id: 2,
    name: "Dimsum Ayam Udang",
    price: "Rp 35.000",
    rating: 4.8,
    reviews: 96,
    image: "/images/products/dimsum.jpg",
    badge: "Rekomendasi"
  },
  {
    id: 3,
    name: "Nugget Ayam Premium",
    price: "Rp 40.000",
    rating: 4.7,
    reviews: 84,
    image: "/images/products/nugget.jpg"
  },
  {
    id: 4,
    name: "Sosis Sapi Bratwurst",
    price: "Rp 50.000",
    rating: 4.9,
    reviews: 112,
  }
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="absolute inset-0 bg-red-50/50"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
        <div className="absolute top-1/2 -left-24 w-72 h-72 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="pt-14 pb-16 md:pt-32 md:pb-36 flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-block px-3 sm:px-4 py-2 bg-amber-100 text-red-700 font-semibold rounded-full text-xs sm:text-sm mb-5 sm:mb-6 shadow-sm border border-amber-200">
                🚀 #1 Pilihan Keluarga Indonesia
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-5 sm:mb-6 tracking-tight">
                Solusi Praktis <span className="text-transparent bg-clip-text bg-linear-to-r from-red-600 to-red-500">Catering Acara</span> & <span className="text-red-600">Frozen Food</span> Berkualitas
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 sm:mb-10 max-w-2xl mx-auto md:mx-0 leading-relaxed">
                Nikmati hidangan lezat berstandar restoran di rumah atau percayakan catering acara spesial Anda kepada kami. Tanpa ribet, selalu fresh, dan higienis.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  href="#katalog"
                  className="inline-flex justify-center items-center px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-lg shadow-red-600/30 transition-all hover:-translate-y-1 group"
                >
                  Katalog Frozen Food
                  <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/catering"
                  className="inline-flex justify-center items-center px-8 py-4 bg-white hover:bg-gray-50 text-gray-800 font-bold rounded-xl border border-gray-200 shadow-sm transition-all hover:-translate-y-1 group"
                >
                  Pesan Catering
                  <ChevronRight className="ml-1 h-5 w-5 text-red-600 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="flex-1 relative w-full max-w-lg mx-auto">
              <div className="aspect-square relative rounded-3xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <Image
                  src="/images/mangkok_bakso1.png"
                  alt="Mangkok Bakso UDA"
                  width={500}
                  height={500}
                  className="object-cover relative z-10"
                  priority
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-5 left-2 sm:-bottom-6 sm:-left-6 bg-white p-3 sm:p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 sm:gap-4 animate-bounce-slow">
                <div className="bg-green-100 p-2 sm:p-3 rounded-full">
                  <Star className="h-5 w-5 sm:h-6 sm:w-6 text-green-500 fill-green-500" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-gray-500 font-medium">Rating Pelanggan</p>
                  <p className="text-sm sm:text-lg font-bold text-gray-900">4.9/5 (10k+ Ulasan)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">Kenapa Memilih BAKSO UDA?</h2>
            <div className="h-1.5 w-24 bg-red-600 mx-auto rounded-full"></div>
            <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">Kami berkomitmen memberikan kualitas terbaik untuk setiap hidangan yang sampai ke meja makan Anda.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 md:gap-10">
            {/* Feature 1 */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
              <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors duration-300">
                <Leaf className="h-8 w-8 text-red-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Bahan Segar</h3>
              <p className="text-gray-600 leading-relaxed">
                Dibuat dari daging pilihan dan bahan-bahan segar berkualitas tinggi tanpa pengawet berbahaya.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
              <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors duration-300">
                <ShieldCheck className="h-8 w-8 text-red-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Higienis & Bersertifikat</h3>
              <p className="text-gray-600 leading-relaxed">
                Diproses secara modern dengan standar kebersihan ketat. 100% Halal dan bersertifikat PIRT.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
              <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors duration-300">
                <Truck className="h-8 w-8 text-red-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Pengiriman Cepat</h3>
              <p className="text-gray-600 leading-relaxed">
                Kondisi frozen tetap terjaga dengan pengiriman instan/sameday menggunakan packaging khusus yang aman.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-red-600 py-12 sm:py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/food.png')] opacity-10 mix-blend-overlay"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-5 sm:mb-6">Siap Menyajikan Hidangan Spesial?</h2>
          <p className="text-amber-100 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto">
            Hubungi kami sekarang untuk mendiskusikan kebutuhan catering acara Anda atau pesan langsung produk frozen food favorit keluarga.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="https://wa.me/6281368356666"
              target="_blank"
              className="inline-flex justify-center items-center px-8 py-4 bg-white text-red-700 font-bold rounded-xl shadow-lg hover:bg-gray-50 transition-all hover:-translate-y-1"
            >
              Hubungi via WhatsApp
            </Link>
            <Link
              href="/catering"
              className="inline-flex justify-center items-center px-8 py-4 bg-red-700 text-white font-bold rounded-xl border border-red-500 hover:bg-orange-700 transition-all hover:-translate-y-1"
            >
              Lihat Menu Catering
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
