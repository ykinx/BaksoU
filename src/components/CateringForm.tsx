"use client";

import React, { useState } from "react";
import {
  Calendar,
  Check,
  ChevronUp,
  CirclePlus,
  Copy,
  ExternalLink,
  MapPin,
  MessageSquarePlus,
  Package,
  Phone,
  Receipt,
  Send,
  ShieldCheck,
  Sparkles,
  Utensils,
  User,
  Users,
  X,
} from "lucide-react";
import NumberStepper from "@/components/NumberStepper";

const WA_NUMBER = "6281368356666";
const BURAS_PRICE = 2000;
const KERUPUK_PANGSIT_PRICE = 50000;

const PACKAGE_OPTIONS = [
  {
    name: "Paket Favorit",
    price: 20000,
    description: "Bakso Biasa 5, mie, dan laksa.",
  },
  {
    name: "Paket Lumayan",
    price: 22000,
    description: "Bakso Biasa 4, bakso goreng, kacang, mie, dan laksa.",
  },
  {
    name: "Paket Premium",
    price: 23000,
    description: "Bakso Biasa 4, bakso goreng, tahu, kacang, mie, dan laksa.",
  },
  {
    name: "Paket Komplit",
    price: 25000,
    description: "Bakso urat, bakso biasa, bakso goreng, tahu, kacang, mie, dan laksa.",
  },
] as const;

type QuantityField = "pax" | "buras" | "kerupukPangsit";

const formatRupiah = (amount: number) => `Rp ${amount.toLocaleString("id-ID")}`;

export default function CateringForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    location: "",
    packageType: "Paket Favorit",
    pax: "75",
    buras: "0",
    kerupukPangsit: "0",
    notes: "",
  });
  const [previewMessage, setPreviewMessage] = useState("");
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const updateQuantity = (field: QuantityField, delta: number, min: number) => {
    setFormData((previous) => {
      const currentValue = Number(previous[field]) || 0;
      return {
        ...previous,
        [field]: String(Math.max(min, currentValue + delta)),
      };
    });
  };

  const paxCount = Math.max(0, Number(formData.pax) || 0);
  const burasCount = Math.max(0, Number(formData.buras) || 0);
  const kerupukPangsitCount = Math.max(0, Number(formData.kerupukPangsit) || 0);
  const selectedPackage = PACKAGE_OPTIONS.find((option) => option.name === formData.packageType);
  const packagePrice = selectedPackage?.price ?? 0;
  const packageSubtotal = packagePrice * paxCount;
  const addOnsTotal = burasCount * BURAS_PRICE + kerupukPangsitCount * KERUPUK_PANGSIT_PRICE;
  const total = packageSubtotal + addOnsTotal;
  const addOnSummary = [
    burasCount > 0 ? `${burasCount} Buras` : "",
    kerupukPangsitCount > 0 ? `${kerupukPangsitCount} Pangsit` : "",
  ].filter(Boolean);
  const dateLabel = formData.date
    ? new Date(`${formData.date}T00:00:00`).toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "-";

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const addOnLines = [
      burasCount > 0
        ? `- Buras: ${burasCount} biji (${formatRupiah(burasCount * BURAS_PRICE)})`
        : "",
      kerupukPangsitCount > 0
        ? `- Kerupuk Pangsit: ${kerupukPangsitCount} bungkus (${formatRupiah(kerupukPangsitCount * KERUPUK_PANGSIT_PRICE)})`
        : "",
    ].filter(Boolean);

    const message = `Halo BAKSO UDA, saya ingin meminta penawaran untuk layanan Catering dengan detail berikut:

*DATA PEMESAN*
- Nama: ${formData.name}
- No. WhatsApp: ${formData.phone}
- Tanggal Acara: ${dateLabel}

*DETAIL PESANAN*
- Paket: ${formData.packageType} (${formatRupiah(packagePrice)} / pax)
- Jumlah Porsi: ${paxCount} pax
- Subtotal paket: ${formatRupiah(packageSubtotal)}

*ADD-ONS TAMBAHAN*
${addOnLines.length > 0 ? addOnLines.join("\n") : "- Tidak ada"}
- Total add-ons: ${formatRupiah(addOnsTotal)}

*TOTAL ESTIMASI: ${formatRupiah(total)}*

*LOKASI PENGIRIMAN / ACARA*
${formData.location}

*CATATAN TAMBAHAN*
${formData.notes || "-"}

Mohon informasi ketersediaan jadwal dan penawaran resminya. Terima kasih!`;

    setPreviewMessage(message);
    setCopyStatus("");
    setIsPreviewOpen(true);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopyStatus("Pesan berhasil disalin.");
    } catch {
      setCopyStatus("Pesan tidak dapat disalin. Silakan salin teks secara manual.");
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="overflow-hidden border-0 bg-transparent shadow-none sm:rounded-3xl sm:border sm:border-stone-100 sm:bg-white sm:shadow-[0_20px_50px_-15px_rgba(28,25,23,0.12)]">
        <div className="h-1 bg-linear-to-r from-red-700 via-orange-500 to-amber-500 sm:h-2" />

        <header className="border-b border-stone-100 bg-white px-5 pb-5 pt-5 text-left sm:bg-linear-to-b sm:from-stone-50/70 sm:to-white sm:px-10 sm:pb-8 sm:pt-10 sm:text-center">
          <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-orange-100 bg-orange-50 px-2.5 py-1 text-[11px] font-bold tracking-wide text-orange-700 sm:mb-4 sm:border-red-100 sm:bg-red-50 sm:px-3.5 sm:py-1.5 sm:text-xs sm:font-semibold sm:text-red-600">
            <Utensils className="h-3 w-3 text-red-600 sm:h-3.5 sm:w-3.5" />
            <span>Katering Acara &amp; Prasmanan</span>
          </div>
          <h2 className="text-[22px] font-extrabold leading-snug tracking-tight text-slate-900 sm:text-3xl">
            Permintaan Penawaran
          </h2>
          <p className="mt-1.5 max-w-lg text-[13px] leading-relaxed text-slate-500 sm:mx-auto sm:mt-2.5 sm:text-base">
            Isi formulir di bawah ini dan tim kami akan segera menghubungi Anda melalui WhatsApp.
          </p>
        </header>

        <form
          id="quotationForm"
          onSubmit={handleSubmit}
          className="space-y-5 bg-[#faf8f5] px-4 py-5 pb-48 sm:space-y-8 sm:bg-white sm:p-10"
        >
          <section
            aria-labelledby="section-pemesan"
            className="space-y-4 rounded-2xl border border-stone-100 bg-white p-4 shadow-[0_2px_12px_-4px_rgba(28,25,23,0.06)] sm:space-y-5 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none"
          >
            <div className="flex items-center gap-2 border-b border-stone-100 pb-2.5 sm:gap-2.5 sm:border-0 sm:pb-0">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-xs font-extrabold text-red-600 sm:h-7 sm:w-7">
                1
              </span>
              <h3 id="section-pemesan" className="text-sm font-bold text-slate-900 sm:text-lg sm:text-slate-800">
                Informasi Pemesan &amp; Acara
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              <div className="space-y-1.5">
                <label htmlFor="catering-name" className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 sm:gap-2 sm:text-sm">
                  <User className="h-3.5 w-3.5 text-red-600 sm:h-4 sm:w-4" />
                  <span>Nama Lengkap <span className="text-red-600">*</span></span>
                </label>
                <input
                  id="catering-name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Contoh: Budi Santoso"
                  className="h-12 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 sm:h-auto sm:bg-stone-50/80 sm:px-4 sm:py-3"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="catering-phone" className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 sm:gap-2 sm:text-sm">
                  <Phone className="h-3.5 w-3.5 text-red-600 sm:h-4 sm:w-4" />
                  <span>Nomor WhatsApp <span className="text-red-600">*</span></span>
                </label>
                <input
                  id="catering-phone"
                  type="tel"
                  name="phone"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Contoh: 081234567890"
                  className="h-12 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 sm:h-auto sm:bg-stone-50/80 sm:px-4 sm:py-3"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="catering-date" className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 sm:gap-2 sm:text-sm">
                  <Calendar className="h-3.5 w-3.5 text-red-600 sm:h-4 sm:w-4" />
                  <span>Tanggal Acara <span className="text-red-600">*</span></span>
                </label>
                <input
                  id="catering-date"
                  type="date"
                  name="date"
                  required
                  min={new Date().toISOString().slice(0, 10)}
                  value={formData.date}
                  onChange={handleChange}
                  className="h-12 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm text-slate-900 transition focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 sm:h-auto sm:bg-stone-50/80 sm:px-4 sm:py-3"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="pax" className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-700 sm:text-sm">
                  <span className="flex items-center gap-2">
                    <Users className="h-3.5 w-3.5 text-red-600 sm:h-4 sm:w-4" />
                    Jumlah Porsi (Pax)
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">Min. 75 pax</span>
                </label>
                <NumberStepper
                  id="pax"
                  itemLabel="porsi"
                  label={null}
                  value={formData.pax}
                  min={75}
                  step={5}
                  compact
                  onChange={(value) => setFormData((previous) => ({ ...previous, pax: value }))}
                  onStep={(delta) => updateQuantity("pax", delta, 75)}
                />
              </div>
            </div>
          </section>

          <hr className="hidden border-stone-100 sm:block" />

          <section
            aria-labelledby="section-paket"
            className="space-y-4 rounded-2xl border border-stone-100 bg-white p-4 shadow-[0_2px_12px_-4px_rgba(28,25,23,0.06)] sm:space-y-6 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none"
          >
            <div className="flex items-center gap-2 border-b border-stone-100 pb-2.5 sm:gap-2.5 sm:border-0 sm:pb-0">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-xs font-extrabold text-red-600 sm:h-7 sm:w-7">
                2
              </span>
              <h3 id="section-paket" className="text-sm font-bold text-slate-900 sm:text-lg sm:text-slate-800">
                Pilihan Paket &amp; Menu Tambahan
              </h3>
            </div>

            <fieldset className="space-y-2.5">
              <legend className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 sm:gap-2 sm:text-sm">
                <Package className="h-3.5 w-3.5 text-red-600 sm:h-4 sm:w-4" />
                Pilih Paket Menu (4 Opsi)
              </legend>
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                {PACKAGE_OPTIONS.map((option) => {
                  const isSelected = formData.packageType === option.name;
                  return (
                    <label key={option.name} className="relative block cursor-pointer">
                      <input
                        type="radio"
                        name="packageType"
                        value={option.name}
                        checked={isSelected}
                        onChange={handleChange}
                        className="peer sr-only"
                      />
                      <span
                        className={`flex h-full min-h-32 flex-col justify-between gap-2 rounded-xl border-2 p-3 transition sm:min-h-36 sm:rounded-2xl sm:p-4 ${
                          isSelected
                            ? "border-red-600 bg-red-50 shadow-[0_8px_20px_-6px_rgba(225,29,72,0.16)] sm:bg-red-50/40 sm:shadow-none"
                            : "border-stone-200 bg-white hover:border-red-200"
                        }`}
                      >
                        {option.name === "Paket Favorit" && (
                          <span className="absolute -top-2.5 left-2.5 rounded-full bg-orange-500 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white shadow-sm sm:left-auto sm:right-3 sm:px-2.5 sm:text-[10px]">
                            ★ Terlaris
                          </span>
                        )}
                        <span className="flex h-full flex-col justify-between gap-2">
                          <span className="flex items-start justify-between gap-1.5">
                            <span className="pt-0.5 text-[13px] font-bold leading-snug text-slate-900 sm:text-sm">
                              {option.name}
                            </span>
                            <span
                              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 transition sm:h-5 sm:w-5 ${
                                isSelected
                                  ? "border-red-600 bg-red-600 text-white"
                                  : "border-stone-300 text-transparent"
                              }`}
                            >
                              <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                            </span>
                          </span>
                          <span className="line-clamp-3 text-[11px] leading-relaxed text-slate-500 sm:line-clamp-2 sm:text-xs">
                            {option.description}
                          </span>
                        </span>
                        <span className="flex items-baseline gap-1 border-t border-stone-100 pt-1.5 sm:pt-2.5">
                          <span className="text-[13px] font-extrabold text-red-600 sm:text-base">
                            {formatRupiah(option.price)}
                          </span>
                          <span className="text-[10px] text-slate-400 sm:text-xs">/pax</span>
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
              <div className="flex items-start gap-2 rounded-xl border border-orange-200/70 bg-orange-50/80 p-2.5 text-[11px] leading-relaxed text-slate-700">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" />
                <p>
                  <span className="font-bold text-slate-900">Isi {formData.packageType}: </span>
                  {selectedPackage?.description}
                </p>
              </div>
            </fieldset>

            <div className="space-y-2 border-t border-stone-100 pt-3 sm:space-y-3 sm:border-0 sm:pt-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 sm:gap-2 sm:text-sm">
                <CirclePlus className="h-3.5 w-3.5 text-red-600 sm:h-4 sm:w-4" />
                <span>
                  Menu Tambahan <span className="font-normal text-slate-400">(Opsional)</span>
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                <NumberStepper
                  id="buras"
                  itemLabel="buras"
                  label={
                    <div>
                      <p className="truncate text-xs font-bold text-slate-800 sm:text-sm">Buras</p>
                      <p className="text-[11px] font-semibold text-red-600 sm:mt-0.5 sm:text-xs">
                        {formatRupiah(BURAS_PRICE)} <span className="font-normal text-slate-400">/biji</span>
                      </p>
                    </div>
                  }
                  value={formData.buras}
                  min={0}
                  step={1}
                  compact
                  onChange={(value) => setFormData((previous) => ({ ...previous, buras: value }))}
                  onStep={(delta) => updateQuantity("buras", delta, 0)}
                />
                <NumberStepper
                  id="kerupukPangsit"
                  itemLabel="kerupuk pangsit"
                  label={
                    <div>
                      <p className="truncate text-xs font-bold text-slate-800 sm:text-sm">Kerupuk Pangsit</p>
                      <p className="text-[11px] font-semibold text-red-600 sm:mt-0.5 sm:text-xs">
                        {formatRupiah(KERUPUK_PANGSIT_PRICE)}{" "}
                        <span className="font-normal text-slate-400">/bks</span>
                      </p>
                    </div>
                  }
                  value={formData.kerupukPangsit}
                  min={0}
                  step={1}
                  compact
                  onChange={(value) => setFormData((previous) => ({ ...previous, kerupukPangsit: value }))}
                  onStep={(delta) => updateQuantity("kerupukPangsit", delta, 0)}
                />
              </div>
            </div>
          </section>

          <section
            aria-labelledby="section-estimasi"
            className="hidden rounded-2xl border border-amber-200/80 bg-linear-to-br from-amber-50 via-amber-50 to-orange-50/70 p-5 shadow-sm sm:block sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3
                id="section-estimasi"
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900/80"
              >
                <Receipt className="h-4 w-4 text-amber-700" />
                Ringkasan Estimasi Biaya
              </h3>
              <span className="rounded-full border border-amber-200/80 bg-white/80 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                {formData.packageType}
              </span>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-3 text-slate-600">
                <span>Subtotal paket ({paxCount} pax)</span>
                <span className="font-semibold text-slate-800">{formatRupiah(packageSubtotal)}</span>
              </div>
              <div className="flex items-center justify-between gap-3 text-slate-600">
                <span>{addOnSummary.length > 0 ? `Total add-ons (${addOnSummary.join(", ")})` : "Total add-ons"}</span>
                <span className="font-semibold text-slate-800">{formatRupiah(addOnsTotal)}</span>
              </div>
              <div className="my-3 border-t border-dashed border-amber-300/90" />
              <div className="flex items-center justify-between gap-3 pt-0.5">
                <div>
                  <span className="block text-base font-bold text-slate-900 sm:text-lg">
                    Total estimasi
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Harga final dapat disesuaikan saat konsultasi
                  </span>
                </div>
                <span className="text-xl font-extrabold tracking-tight text-red-600 sm:text-2xl">
                  {formatRupiah(total)}
                </span>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="section-pengiriman"
            className="space-y-4 rounded-2xl border border-stone-100 bg-white p-4 shadow-[0_2px_12px_-4px_rgba(28,25,23,0.06)] sm:space-y-5 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none"
          >
            <div className="flex items-center gap-2 border-b border-stone-100 pb-2.5 sm:gap-2.5 sm:border-0 sm:pb-0">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-xs font-extrabold text-red-600 sm:h-7 sm:w-7">
                3
              </span>
              <h3 id="section-pengiriman" className="text-sm font-bold text-slate-900 sm:text-lg sm:text-slate-800">
                Lokasi &amp; Catatan Tambahan
              </h3>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="catering-location" className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 sm:gap-2 sm:text-sm">
                <MapPin className="h-3.5 w-3.5 text-red-600 sm:h-4 sm:w-4" />
                <span>Lokasi Pengiriman / Acara <span className="text-red-600">*</span></span>
              </label>
              <textarea
                id="catering-location"
                name="location"
                rows={3}
                required
                value={formData.location}
                onChange={handleChange}
                placeholder="Detail alamat lengkap pengiriman acara..."
                className="w-full resize-none rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-3 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 sm:resize-y sm:bg-stone-50/80 sm:px-4"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="catering-notes" className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 sm:gap-2 sm:text-sm">
                <MessageSquarePlus className="h-3.5 w-3.5 text-orange-500 sm:h-4 sm:w-4" />
                <span>
                  Catatan Tambahan <span className="font-normal text-slate-400">(Opsional)</span>
                </span>
              </label>
              <textarea
                id="catering-notes"
                name="notes"
                rows={2}
                value={formData.notes}
                onChange={handleChange}
                placeholder="Ada request khusus seperti alergi makanan, permintaan menu tertentu, dll?"
                className="w-full resize-none rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-3 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 sm:resize-y sm:bg-stone-50/80 sm:px-4"
              />
            </div>
          </section>

          <div className="hidden space-y-3 pt-2 sm:block">
            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-6 py-4 text-base font-bold text-white shadow-[0_10px_25px_-5px_rgba(37,211,102,0.45)] transition-all duration-200 hover:bg-[#1ebe5d] hover:shadow-[0_14px_30px_-5px_rgba(37,211,102,0.55)] active:scale-[0.99]"
            >
              <Send className="h-5 w-5" />
              Kirim Permintaan via WhatsApp
            </button>
            <p className="flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
              Data Anda aman. Tombol ini hanya akan membuka aplikasi WhatsApp Anda.
            </p>
          </div>
        </form>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-60 border-t border-amber-200/80 bg-white/95 shadow-[0_-10px_30px_-10px_rgba(28,25,23,0.12)] backdrop-blur-md sm:hidden">
        <div
          id="mobile-cost-breakdown"
          className={`${isBreakdownOpen ? "block" : "hidden"} space-y-2 border-b border-amber-200/70 bg-amber-50/95 px-4 pb-2.5 pt-3.5 text-xs`}
        >
          <div className="flex items-center justify-between text-slate-600">
            <span>Subtotal paket ({paxCount} pax)</span>
            <span className="font-semibold text-slate-800">{formatRupiah(packageSubtotal)}</span>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span>
              {addOnSummary.length > 0 ? `Total add-ons (${addOnSummary.join(", ")})` : "Total add-ons"}
            </span>
            <span className="font-semibold text-slate-800">{formatRupiah(addOnsTotal)}</span>
          </div>
          <div className="flex items-center justify-between border-t border-dashed border-amber-300/80 pt-1.5 text-[11px] text-amber-800">
            <span className="font-semibold">
              {formData.packageType} ({formatRupiah(packagePrice)} / pax)
            </span>
            <span>*Estimasi awal</span>
          </div>
        </div>

        <div className="space-y-2.5 px-4 pb-3 pt-2.5">
          <button
            type="button"
            aria-expanded={isBreakdownOpen}
            aria-controls="mobile-cost-breakdown"
            onClick={() => setIsBreakdownOpen((isOpen) => !isOpen)}
            className="flex w-full items-center justify-between rounded-xl border border-amber-200/80 bg-amber-50 px-3.5 py-2 text-left transition hover:bg-amber-100/70"
          >
            <span>
              <span className="flex items-center gap-1 text-[11px] font-semibold text-amber-900/80">
                Total Estimasi
                <span className="font-bold text-amber-700 underline decoration-amber-400 underline-offset-2">
                  {isBreakdownOpen ? "Tutup" : "Rincian"}
                </span>
              </span>
              <span className="block text-lg font-extrabold leading-tight tracking-tight text-slate-900">
                {formatRupiah(total)}
              </span>
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-200/80 bg-white text-amber-800 shadow-sm">
              <ChevronUp className={`h-4 w-4 transition-transform ${isBreakdownOpen ? "rotate-180" : ""}`} />
            </span>
          </button>
          <button
            type="submit"
            form="quotationForm"
            className="flex h-12 w-full touch-manipulation cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#22C55E] px-4 text-sm font-bold text-white shadow-[0_8px_20px_-4px_rgba(34,197,94,0.45)] transition active:scale-[0.98] active:bg-[#15803D]"
          >
            <Send className="h-4 w-4" />
            Kirim Permintaan via WhatsApp
          </button>
          <p className="flex items-center justify-center gap-1 text-center text-[10px] leading-tight text-slate-500">
            <ShieldCheck className="h-3 w-3 shrink-0 text-green-600" />
            Data Anda aman. Tombol ini hanya akan membuka aplikasi WhatsApp Anda.
          </p>
        </div>
      </div>

      {isPreviewOpen && (
        <div
          className="fixed inset-0 flex flex-col justify-end bg-slate-900/60 backdrop-blur-sm sm:items-center sm:justify-center sm:p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsPreviewOpen(false);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") setIsPreviewOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="catering-preview-title"
            className="w-full overflow-hidden rounded-t-3xl border-t border-stone-100 bg-white shadow-2xl sm:max-w-md sm:rounded-3xl sm:border"
          >
            <div className="flex justify-center bg-emerald-600 pt-2.5 sm:hidden">
              <span className="h-1 w-10 rounded-full bg-white/40" />
            </div>
            <div className="flex items-center justify-between bg-emerald-600 px-5 py-3 text-white sm:px-6 sm:py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                  <MessageSquarePlus className="h-4 w-4" />
                </span>
                <div>
                  <h3 id="catering-preview-title" className="text-base font-bold leading-tight">
                    Pratinjau Pesan WhatsApp
                  </h3>
                  <p className="text-[11px] text-emerald-100">Siap dikirim ke Admin Katering</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsPreviewOpen(false)}
                aria-label="Tutup pratinjau"
                className="rounded-xl p-1.5 transition hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[45vh] overflow-y-auto bg-[#efeae2] p-4 sm:max-h-[60vh] sm:p-6">
              <pre className="whitespace-pre-wrap wrap-break-word rounded-2xl rounded-tr-sm border border-emerald-200/60 bg-[#d9fdd3] p-3.5 font-sans text-xs leading-relaxed text-slate-800 shadow-sm sm:p-4 sm:text-sm">
                {previewMessage}
              </pre>
            </div>

            <div className="flex gap-2.5 border-t border-stone-100 bg-white p-4 sm:p-5">
              <button
                type="button"
                onClick={handleCopyMessage}
                className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-stone-200 px-3 text-xs font-semibold text-slate-700 transition hover:bg-stone-50 sm:gap-2 sm:px-4 sm:text-sm"
              >
                <Copy className="h-4 w-4" />
                {copyStatus.startsWith("Pesan berhasil") ? "Tersalin!" : "Salin Teks"}
              </button>
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(previewMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 flex-[1.4] items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#1ebe5d] sm:gap-2 sm:px-4 sm:text-sm"
              >
                <ExternalLink className="h-4 w-4" />
                Buka WhatsApp
              </a>
            </div>
            {copyStatus && (
              <p role="status" className="px-5 pb-4 text-center text-xs text-slate-600">
                {copyStatus}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
