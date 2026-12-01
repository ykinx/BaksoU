"use client";

import React, { useState } from "react";
import { MapPin, Package, Phone, Send, User } from "lucide-react";
import { products } from "@/data/products";

const WHATSAPP_NUMBER = "6281368356666";

export default function FrozenFoodForm() {
  const [submissionError, setSubmissionError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    productId: products[0]?.id ?? "",
    quantity: 1,
    address: "",
    notes: "",
  });

  const selectedProduct = products.find((product) => product.id === formData.productId);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: name === "quantity" ? Number(value) : value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedProduct) {
      setSubmissionError("Silakan pilih produk yang tersedia sebelum melanjutkan.");
      return;
    }

    setSubmissionError("");
    const message = `Halo BAKSO UDA, saya ingin memesan Frozen Food dengan detail berikut:

*Detail Pemesan*
- Nama: ${formData.name}
- No. WA: ${formData.phone}

*Detail Pesanan*
- Produk: ${selectedProduct.name}
- Harga: Rp ${selectedProduct.price.toLocaleString("id-ID")}
- Jumlah: ${formData.quantity}
- Alamat Pengiriman: ${formData.address}

*Catatan Tambahan*
${formData.notes || "-"}

Terima kasih.`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 sm:p-8 rounded-3xl shadow-lg border border-gray-100 max-w-2xl mx-auto text-black"
    >
      <div className="text-center mb-6 sm:mb-8">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Form Pemesanan Frozen Food</h3>
        <p className="text-black">
          Isi formulir berikut dan lanjutkan pemesanan melalui WhatsApp.
        </p>
      </div>

      {submissionError && (
        <p role="alert" className="mb-4 text-sm font-medium text-red-700">
          {submissionError}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6">
        <div className="space-y-2">
          <label htmlFor="frozen-name" className="text-sm font-semibold text-black flex items-center gap-2">
            <User className="h-4 w-4 text-red-600" /> Nama Lengkap
          </label>
          <input
            id="frozen-name"
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors outline-none bg-gray-50 focus:bg-white text-black"
            placeholder="Contoh: Budi Santoso"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="frozen-phone" className="text-sm font-semibold text-black flex items-center gap-2">
            <Phone className="h-4 w-4 text-red-600" /> Nomor WhatsApp
          </label>
          <input
            id="frozen-phone"
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors outline-none bg-gray-50 focus:bg-white text-black"
            placeholder="Contoh: 081234567890"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="frozen-product" className="text-sm font-semibold text-black flex items-center gap-2">
            <Package className="h-4 w-4 text-red-600" /> Pilihan Produk
          </label>
          <select
            id="frozen-product"
            name="productId"
            required
            value={formData.productId}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors outline-none bg-gray-50 focus:bg-white text-black"
          >
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} (Rp {product.price.toLocaleString("id-ID")})
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="frozen-quantity" className="text-sm font-semibold text-black">
            Jumlah
          </label>
          <input
            id="frozen-quantity"
            type="number"
            name="quantity"
            min="1"
            required
            value={formData.quantity}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors outline-none bg-gray-50 focus:bg-white text-black"
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <label htmlFor="frozen-address" className="text-sm font-semibold text-black flex items-center gap-2">
            <MapPin className="h-4 w-4 text-red-600" /> Alamat Pengiriman
          </label>
          <textarea
            id="frozen-address"
            name="address"
            required
            rows={2}
            value={formData.address}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors outline-none bg-gray-50 focus:bg-white resize-none text-black"
            placeholder="Masukkan alamat lengkap pengiriman..."
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <label htmlFor="frozen-notes" className="text-sm font-semibold text-black">
            Catatan Tambahan (Opsional)
          </label>
          <textarea
            id="frozen-notes"
            name="notes"
            rows={3}
            value={formData.notes}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors outline-none bg-gray-50 focus:bg-white resize-none text-black"
            placeholder="Tulis catatan untuk pesanan Anda..."
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 hover:-translate-y-1"
      >
        <Send className="h-5 w-5" />
        Pesan via WhatsApp
      </button>

      <p className="text-xs text-center text-black mt-4">
        Pesanan Anda akan diteruskan ke WhatsApp untuk konfirmasi.
      </p>
    </form>
  );
}
