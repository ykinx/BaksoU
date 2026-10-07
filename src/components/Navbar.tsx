"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cartCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold text-red-600">
              BAKSO <span className="text-slate-900">UDA</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Home</Link>
            <Link href="/frozen-food" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Katalog Frozen</Link>
            <Link href="/catering" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Catering</Link>
            <Link href="/about" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Tentang Kami</Link>
            <Link href="/#faq" className="text-gray-700 hover:text-red-600 font-medium transition-colors">FAQ</Link>
          </div>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-gray-700 hover:text-red-600 transition-colors group">
              <ShoppingCart className="h-6 w-6 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full shadow-sm animate-bounce-slow">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              type="button"
              className="md:hidden p-2 text-gray-700 hover:text-red-600 transition-colors"
              aria-label={isMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-controls="mobile-navigation"
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`${isMobileMenuOpen ? "block" : "hidden"} md:hidden border-t border-gray-100 bg-white`}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6">
          <div className="flex flex-col">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="py-3 text-gray-700 hover:text-red-600 font-medium transition-colors">Home</Link>
            <Link href="/frozen-food" onClick={() => setIsMobileMenuOpen(false)} className="py-3 text-gray-700 hover:text-red-600 font-medium transition-colors">Katalog Frozen</Link>
            <Link href="/catering" onClick={() => setIsMobileMenuOpen(false)} className="py-3 text-gray-700 hover:text-red-600 font-medium transition-colors">Catering</Link>
            <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="py-3 text-gray-700 hover:text-red-600 font-medium transition-colors">Tentang Kami</Link>
            <Link href="/#faq" onClick={() => setIsMobileMenuOpen(false)} className="py-3 text-gray-700 hover:text-red-600 font-medium transition-colors">FAQ</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
