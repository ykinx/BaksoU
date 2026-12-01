"use client";

import React, { useState } from "react";
import { Send, Calendar, MapPin, User, Phone, Users, Package } from "lucide-react";

const WA_NUMBER = "6281234567890"; // Ganti dengan nomor WhatsApp admin yang sebenarnya

export default function CateringForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    location: "",
    packageType: "Paket Favorit",
    pax: 75,
    notes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Formatting the message for WhatsApp
    const message = `Halo BAKSO UDA, saya ingin meminta penawaran untuk layanan Catering dengan detail sebagai berikut:

*📝 Detail Pemesan*
- Nama: ${formData.name}
- No. WA: ${formData.phone}

*📅 Detail Acara*
- Tanggal: ${formData.date}
- Lokasi: ${formData.location}

*🍱 Pesanan*
- Pilihan Paket: ${formData.packageType}
- Jumlah Porsi: ${formData.pax} Pax

*💡 Catatan Tambahan*
${formData.notes ? formData.notes : "-"}

Terima kasih.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/6281368356666?text=${encodedMessage}`;

    // Open in new tab
    window.open(whatsappUrl, "_blank");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 sm:p-8 rounded-3xl shadow-lg border border-gray-100 max-w-2xl mx-auto text-black">
      <div className="text-center mb-6 sm:mb-8">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Permintaan Penawaran</h3>
        <p className="text-black">Isi formulir di bawah ini dan tim kami akan segera menghubungi Anda melalui WhatsApp.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6">
        {/* Nama Lengkap */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-black flex items-center gap-2">
            <User className="h-4 w-4 text-red-600" /> Nama Lengkap
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors outline-none bg-gray-50 focus:bg-white text-black"
            placeholder="Contoh: Budi Santoso"
          />
        </div>

        {/* Nomor WA */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-black flex items-center gap-2">
            <Phone className="h-4 w-4 text-red-600" /> Nomor WhatsApp
          </label>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors outline-none bg-gray-50 focus:bg-white text-black"
            placeholder="Contoh: 081234567890"
          />
        </div>

        {/* Tanggal Acara */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-black flex items-center gap-2">
            <Calendar className="h-4 w-4 text-red-600" /> Tanggal Acara
          </label>
          <input
            type="date"
            name="date"
            required
            value={formData.date}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors outline-none bg-gray-50 focus:bg-white text-black"
          />
        </div>

        {/* Jumlah Porsi */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-black flex items-center gap-2">
            <Users className="h-4 w-4 text-red-600" /> Jumlah Porsi (Pax)
          </label>
          <input
            type="number"
            name="pax"
            min="75"
            required
            value={formData.pax}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors outline-none bg-gray-50 focus:bg-white text-black"
          />
        </div>

        {/* Pilihan Paket */}
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-semibold text-black flex items-center gap-2">
            <Package className="h-4 w-4 text-red-600" /> Pilihan Paket
          </label>
          <select
            name="packageType"
            value={formData.packageType}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors outline-none bg-gray-50 focus:bg-white appearance-none cursor-pointer text-black"
          >
            <option value="Paket Favorit">Paket Favorit (Rp 20.000 / pax)</option>
            <option value="Paket Lumayan">Paket Lumayan (Rp 22.000 / pax)</option>
            <option value="Paket Premium">Paket Premium (Rp 23.000 / pax)</option>
            <option value="Paket Komplit">Paket Komplit (Rp 25.000 / pax)</option>
            <option value="Custom Menu">Custom Menu / Konsultasi Dulu</option>
          </select>
        </div>

        {/* Lokasi Pengiriman */}
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-semibold text-black flex items-center gap-2">
            <MapPin className="h-4 w-4 text-red-600" /> Lokasi Pengiriman / Acara
          </label>
          <textarea
            name="location"
            required
            rows={2}
            value={formData.location}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors outline-none bg-gray-50 focus:bg-white resize-none text-black"
            placeholder="Detail alamat lengkap pengiriman acara..."
          ></textarea>
        </div>

        {/* Catatan Tambahan */}
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-semibold text-black">Catatan Tambahan (Opsional)</label>
          <textarea
            name="notes"
            rows={3}
            value={formData.notes}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors outline-none bg-gray-50 focus:bg-white resize-none text-black"
            placeholder="Ada request khusus seperti alergi makanan, permintaan menu tertentu, dll?"
          ></textarea>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 hover:-translate-y-1"
      >
        <Send className="h-5 w-5" />
        Kirim Permintaan via WhatsApp
      </button>

      <p className="text-xs text-center text-black mt-4">
        Data Anda aman. Tombol ini hanya akan membuka aplikasi WhatsApp Anda.
      </p>
    </form>
  );
}
