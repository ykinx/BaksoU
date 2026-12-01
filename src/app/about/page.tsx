import React from "react";
import { Metadata } from "next";
import { ShieldCheck, Sparkles, PackageCheck, Quote, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Tentang Kami | BAKSO UDA - Dapur Sentral Modern & Higienis",
  description: "Kenali lebih dekat BAKSO UDA. Kami mengoperasikan dapur sentral berstandar tinggi untuk memastikan setiap produk catering dan frozen food kami lezat, higienis, dan 100% Halal.",
  keywords: ["catering higienis", "dapur sentral baksou", "frozen food halal", "catering jakarta", "baksou"],
};

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      
      {/* Hero Story Section */}
      <section className="relative bg-red-50 py-14 sm:py-18 md:py-24 overflow-hidden border-b border-gray-100">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-red-100 rounded-l-full mix-blend-multiply opacity-50 transform translate-x-1/3"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-5 sm:mb-6">
              Di Balik Kelezatan <span className="text-red-600">BAKSO UDA</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed mb-6 sm:mb-8">
              Meskipun kami beroperasi sebagai <strong>Cloud Kitchen (Dapur Sentral)</strong> tanpa restoran fisik untuk dine-in, komitmen kami terhadap kualitas tidak pernah surut. Kami mendedikasikan 100% fasilitas kami murni untuk proses produksi yang terstandarisasi, memastikan hidangan yang sampai ke rumah atau acara Anda terjamin kesegarannya.
            </p>
            <div className="inline-flex items-center gap-2 bg-white px-4 sm:px-6 py-3 rounded-2xl sm:rounded-full shadow-sm border border-red-100 text-sm sm:text-base text-red-700 font-semibold">
              <Sparkles className="h-5 w-5" /> Standar Restoran Bintang 5 di Rumah Anda
            </div>
          </div>
        </div>
      </section>

      {/* Hygiene & Safety Standards */}
      <section className="py-14 sm:py-18 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">Standar Kebersihan & Keamanan</h2>
            <div className="h-1.5 w-24 bg-red-600 mx-auto rounded-full"></div>
            <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
              Kepercayaan Anda adalah prioritas kami. Ini adalah pilar utama operasional dapur sentral BAKSO UDA.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 md:gap-10">
            {/* Standard 1 */}
            <div className="bg-gray-50 rounded-3xl p-6 sm:p-8 border border-gray-100 hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-gray-200 text-red-600">
                <Sparkles className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Fasilitas Dapur Steril</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Dapur sentral kami dirancang khusus dengan zonasi area bersih dan kotor yang terpisah, lantai epoxy anti bakteri, dan sanitasi rutin berkala.
              </p>
            </div>

            {/* Standard 2 */}
            <div className="bg-gray-50 rounded-3xl p-6 sm:p-8 border border-gray-100 hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-gray-200 text-red-600">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Protokol APD Ketat</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Seluruh staf dapur wajib menggunakan Alat Pelindung Diri (APD) lengkap termasuk masker, sarung tangan food-grade, dan hairnet selama produksi.
              </p>
            </div>

            {/* Standard 3 */}
            <div className="bg-gray-50 rounded-3xl p-6 sm:p-8 border border-gray-100 hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-gray-200 text-red-600">
                <PackageCheck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Vacuum Sealed Packaging</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Untuk menjaga kesegaran dan memperpanjang masa simpan tanpa pengawet, semua produk dikemas menggunakan mesin vacuum sealer kelas industri.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-14 sm:py-16 md:py-20 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 justify-between">
            <div className="lg:w-1/2 text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-5 sm:mb-6">Legalitas & Sertifikasi Resmi</h2>
              <p className="text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
                Operasional dapur kami diawasi dan disertifikasi oleh lembaga berwenang. Kami menjamin setiap gigitan produk BAKSO UDA 100% Halal, aman, dan berkualitas standar BPOM & Dinkes.
              </p>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-3 sm:gap-6">
              <div className="bg-white text-red-600 rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center shadow-sm border border-red-100 hover:shadow-lg transition-all duration-300">
                <h3 className="text-center text-sm sm:text-lg font-bold">Sertifikasi Halal</h3>
              </div>
              <div className="bg-white text-red-600 rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center shadow-sm border border-red-100 hover:shadow-lg transition-all duration-300">
                <h3 className="text-center text-sm sm:text-lg font-bold">Terdaftar BPOM</h3>
              </div>
              <div className="bg-white text-red-600 rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center shadow-sm border border-red-100 hover:shadow-lg transition-all duration-300">
                <h3 className="text-center text-sm sm:text-lg font-bold">Izin Dinkes</h3>
              </div>
              <div className="bg-white text-red-600 rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center shadow-sm border border-red-100 hover:shadow-lg transition-all duration-300">
                <h3 className="text-center text-sm sm:text-lg font-bold">ISO 22000</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-14 sm:py-18 md:py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">Apa Kata Pelanggan Kami?</h2>
            <div className="h-1.5 w-24 bg-red-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {/* Review 1 */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col relative">
              <Quote className="absolute top-6 right-6 h-10 w-10 text-red-100" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-8 grow relative z-10">
                “Pesan paket prasmanan buat acara arisan keluarga. Makanan enak banget, porsi melimpah, dan yang paling penting datangnya on time dengan wadah yang sangat higienis tertutup rapat.”
              </p>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center text-red-700 font-bold text-lg">
                  S
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Siti Rahmawati</h4>
                  <p className="text-sm text-gray-500">Pelanggan Catering</p>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col relative">
              <Quote className="absolute top-6 right-6 h-10 w-10 text-red-100" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-8 grow relative z-10">
                “Udah langganan beli Dimsum &amp; Bakso Urat frozennya. Packagingnya mantap banget pakai vacuum, jadi aman ditaruh freezer lama-lama. Rasanya nggak berubah, anak-anak suka banget!”
              </p>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center text-red-700 font-bold text-lg">
                  A
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Andi Pratama</h4>
                  <p className="text-sm text-gray-500">Pelanggan Frozen Food</p>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col relative">
              <Quote className="absolute top-6 right-6 h-10 w-10 text-red-100" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-8 grow relative z-10">
                “Awalnya ragu karena nggak ada restonya, tapi pas coba pesan snack box untuk acara kantor, wow packagingnya premium banget dan rasanya bintang 5. Recommended!”
              </p>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center text-red-700 font-bold text-lg">
                  D
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Diana Putri</h4>
                  <p className="text-sm text-gray-500">Corporate HR</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
