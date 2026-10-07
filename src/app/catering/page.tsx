import React from "react";
import Image from "next/image";
import { CheckCircle2, Info } from "lucide-react";
import CateringForm from "@/components/CateringForm";

// Dummy data for catering packages
const packages = [
  {
    id: "pkg-1",
    name: "Paket Lumayan",
    price: "Rp 22.000",
    moq: 75,
    image: "/images/paketlumayan.png",
    description: "Praktis dan higienis. Cocok untuk acara meeting, seminar, atau pengajian.",
    menu: [
      "Bakso Biasa 4",
      "Bakso Goreng 1",
      "Kacang",
      "Mie",
      "Laksa"
    ]
  },
  {
    id: "pkg-2",
    name: "Paket Premium",
    price: "Rp 23.000",
    moq: 75,
    image: "/images/paketpremium.png",
    description: "Konsep elegan untuk resepsi pernikahan, syukuran, atau acara korporat berskala besar.",
    menu: [
      "Bakso Biasa 4",
      "Bakso Goreng 1",
      "Tahu 1",
      "Kacang",
      "Mie",
      "Laksa",
    ]
  },
  {
    id: "pkg-3",
    name: "Paket Komplit",
    price: "Rp 25.000",
    moq: 75,
    image: "/images/paketkomplit.png",
    description: "Pendamping sempurna untuk jeda istirahat acara formal maupun kasual Anda.",
    menu: [
      "Bakso Urat sedang 1",
      "Bakso Biasa 3",
      "Bakso Goreng 1",
      "Tahu",
      "Kacang",
      "Mie",
      "Laksa"
    ]
  },
  {
    id: "pkg-4",
    name: "Paket Favorit",
    price: "Rp 20.000",
    moq: 75,
    image: "/images/paketfavorit.png",
    description: "Pilihan ideal untuk acara keluarga, hajatan, atau syukuran dengan menu variatif dan istimewa.",
    menu: [
      "Bakso Biasa 5",
      "Mie",
      "Laksa"
    ]
  }
];

export default function CateringPage() {
  return (
    <div className="bg-amber-100 min-h-screen">

      {/* Hero Section */}
      <section className="bg-amber-200 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
            Layanan Catering Profesional
          </h1>
          <p className="text-gray-800 text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Hadirkan momen tak terlupakan dengan hidangan istimewa dari BAKSO UDA. Kami siap melayani segala kebutuhan konsumsi acara Anda dengan kualitas terbaik.
          </p>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-20 -mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Pilihan Paket Catering</h2>
            <div className="h-1.5 w-24 bg-red-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 xl:gap-8 items-stretch">
            {packages.map((pkg, index) => {
              // Accent logic: index 0 (Nasi Kotak/Lumayan) -> Green, index 1 (Prasmanan/Favorit) -> Blue, index 2 -> Amber, index 3 -> Rose
              const accentBg = index === 0 ? "bg-green-600" : index === 1 ? "bg-blue-600" : index === 2 ? "bg-amber-400" : "bg-rose-500";
              const accentLightBg = index === 0 ? "bg-green-50" : index === 1 ? "bg-blue-50" : index === 2 ? "bg-amber-50" : "bg-rose-50";
              const accentText = index === 0 ? "text-green-700" : index === 1 ? "text-blue-700" : index === 2 ? "text-amber-700" : "text-rose-700";
              const isMiddle = index === 1 || index === 2;
              return (
                <div key={pkg.id} className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group">

                  {/* Image Container */}
                  <div className="relative aspect-square w-full bg-slate-900 overflow-hidden">
                    <div className={`absolute top-4 left-4 z-30 ${accentBg} text-white text-xs font-bold px-3 py-1 rounded-full shadow-md`}>
                      {index === 0 ? "Paket Hemat" : index === 1 ? "Paket Favorit" : index === 2 ? "Paket Komplit" : "Snack Ringan"}
                    </div>
                    <Image
                      src={pkg.image}
                      alt={pkg.name}
                      fill
                      className="object-cover relative z-10 group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent z-10 pointer-events-none"></div>
                    <div className="absolute bottom-4 left-4 right-4 z-20">
                      <h3 className="text-2xl font-bold text-white drop-shadow-md">{pkg.name}</h3>
                    </div>
                  </div>

                  <div className="p-8 grow flex flex-col">
                    <p className="text-gray-600 mb-6 italic">{pkg.description}</p>

                    <div className="mb-6 grow">
                      <h4 className="font-semibold text-gray-900 mb-3 border-b pb-2">Contoh Menu:</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        {pkg.menu.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className={`h-4 w-4 mt-0.5 shrink-0 ${accentText}`} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className={`${accentLightBg} p-4 rounded-2xl mt-auto`}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-600">Mulai dari</span>
                        <span className={`text-xs font-semibold bg-white px-2 py-1 rounded border flex items-center gap-1 ${accentText}`}>
                          <Info className="h-3 w-3" /> Min. {pkg.moq} Pax
                        </span>
                      </div>
                      <div className={`text-2xl font-extrabold ${accentText}`}>
                        {pkg.price} <span className="text-sm opacity-70 font-normal">/ pax</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Form Section */}
      <section id="form-pemesanan" className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CateringForm />
        </div>
      </section>

    </div>
  );
}
