"use client";

import React, { useState } from "react";
import {
  Bike,
  Check,
  CheckCircle2,
  ChevronUp,
  ClipboardPaste,
  Copy,
  ExternalLink,
  Link2,
  LocateFixed,
  MapPin,
  MessageSquarePlus,
  Package,
  Phone,
  Receipt,
  Send,
  Signpost,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import NumberStepper from "@/components/NumberStepper";
import { products } from "@/data/products";

const WHATSAPP_NUMBER = "6281368356666";
const formatRupiah = (amount: number) => `Rp ${amount.toLocaleString("id-ID")}`;

type FrozenFoodFormData = {
  name: string;
  phone: string;
  quantities: Record<string, string>;
  address: string;
  landmark: string;
  mapsLink: string;
  notes: string;
};

type LocationFeedback = {
  kind: "success" | "error" | "info";
  message: string;
};

export default function FrozenFoodForm() {
  const [formData, setFormData] = useState<FrozenFoodFormData>({
    name: "",
    phone: "",
    quantities: {},
    address: "",
    landmark: "",
    mapsLink: "",
    notes: "",
  });
  const [submissionError, setSubmissionError] = useState("");
  const [previewMessage, setPreviewMessage] = useState("");
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [locationFeedback, setLocationFeedback] = useState<LocationFeedback | null>(null);

  const selectedItems = products.flatMap((product) => {
    const quantityValue = formData.quantities[product.id];
    if (quantityValue === undefined) return [];

    const quantity = Math.max(1, Number(quantityValue) || 0);
    return [{ product, quantity, subtotal: product.price * quantity }];
  });
  const total = selectedItems.reduce((sum, item) => sum + item.subtotal, 0);
  const mapsLinkValue = formData.mapsLink.trim();
  const isMapsLinkReady =
    mapsLinkValue.length > 10 &&
    (/^https?:\/\//i.test(mapsLinkValue) || /maps\.google|goo\.gl/i.test(mapsLinkValue));

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    if (name === "mapsLink") setLocationFeedback(null);
  };

  const toggleProduct = (productId: string, isSelected: boolean) => {
    setFormData((previous) => {
      const quantities = { ...previous.quantities };
      if (isSelected) quantities[productId] = "1";
      else delete quantities[productId];
      return { ...previous, quantities };
    });
    setSubmissionError("");
  };

  const setProductQuantity = (productId: string, value: string) => {
    setFormData((previous) => ({
      ...previous,
      quantities: { ...previous.quantities, [productId]: value },
    }));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setFormData((previous) => {
      const currentQuantity = Number(previous.quantities[productId]) || 0;
      return {
        ...previous,
        quantities: {
          ...previous.quantities,
          [productId]: String(Math.max(1, currentQuantity + delta)),
        },
      };
    });
  };

  const handlePasteMapsLink = async () => {
    if (!navigator.clipboard?.readText) {
      setLocationFeedback({
        kind: "info",
        message: "Clipboard tidak tersedia. Tempel tautan Google Maps secara manual.",
      });
      return;
    }

    try {
      const clipboardText = await navigator.clipboard.readText();
      if (!clipboardText.trim()) {
        setLocationFeedback({
          kind: "info",
          message: "Clipboard kosong. Salin tautan Google Maps terlebih dahulu.",
        });
        return;
      }

      setFormData((previous) => ({ ...previous, mapsLink: clipboardText.trim() }));
      setLocationFeedback({ kind: "success", message: "Tautan berhasil ditempel." });
    } catch {
      setLocationFeedback({
        kind: "error",
        message: "Izin clipboard dibatasi. Tempel tautan secara manual pada kolom.",
      });
    }
  };

  const handleUseCurrentLocation = () => {
    if (!("geolocation" in navigator)) {
      setLocationFeedback({
        kind: "error",
        message: "Perangkat atau browser tidak mendukung fitur GPS.",
      });
      return;
    }

    setIsLocating(true);
    setLocationFeedback(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude.toFixed(6);
        const longitude = position.coords.longitude.toFixed(6);
        setFormData((previous) => ({
          ...previous,
          mapsLink: `https://maps.google.com/?q=${latitude},${longitude}`,
        }));
        setIsLocating(false);
        setLocationFeedback({ kind: "success", message: "Titik GPS berhasil ditambahkan." });
      },
      (error) => {
        let message = "Izin lokasi ditolak. Izinkan akses GPS atau tempel tautan Google Maps manual.";
        if (error.code === error.POSITION_UNAVAILABLE) {
          message = "Sinyal GPS tidak tersedia. Silakan tempel tautan Google Maps secara manual.";
        } else if (error.code === error.TIMEOUT) {
          message = "Waktu deteksi GPS habis. Silakan coba lagi atau tempel tautan manual.";
        }
        setIsLocating(false);
        setLocationFeedback({ kind: "error", message });
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 },
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (selectedItems.length === 0) {
      setSubmissionError("Pilih minimal satu produk sebelum melanjutkan.");
      return;
    }

    setSubmissionError("");
    const orderLines = selectedItems
      .map(
        ({ product, quantity, subtotal }) =>
          `- ${product.name}: ${quantity} x ${formatRupiah(product.price)} = ${formatRupiah(subtotal)}`,
      )
      .join("\n");
    const message = `Halo BAKSO UDA, saya ingin memesan Frozen Food dengan detail berikut:

*DATA PEMESAN*
- Nama: ${formData.name}
- No. WhatsApp: ${formData.phone}

*DETAIL PESANAN*
${orderLines}
- Total pesanan: ${formatRupiah(total)}

*DETAIL PENGIRIMAN & LOKASI*
${formData.address}
- Patokan / ciri rumah: ${formData.landmark || "-"}
- Titik Google Maps: ${formData.mapsLink || "-"}

*CATATAN TAMBAHAN*
${formData.notes || "-"}

Terima kasih.`;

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
            <Package className="h-3 w-3 text-red-600 sm:h-3.5 sm:w-3.5" />
            <span>Frozen Food Praktis</span>
          </div>
          <h2 className="text-[22px] font-extrabold leading-snug tracking-tight text-slate-900 sm:text-3xl">
            Form Pemesanan Frozen Food
          </h2>
          <p className="mt-1.5 max-w-lg text-[13px] leading-relaxed text-slate-500 sm:mx-auto sm:mt-2.5 sm:text-base">
            Pilih satu atau beberapa produk, lalu tentukan jumlah untuk setiap produk.
          </p>
        </header>

        <form
          id="frozenOrderForm"
          onSubmit={handleSubmit}
          className="space-y-5 bg-[#faf8f5] px-4 py-5 pb-48 sm:space-y-8 sm:bg-white sm:p-10"
        >
          <section
            aria-labelledby="frozen-customer-section"
            className="space-y-4 rounded-2xl border border-stone-100 bg-white p-4 shadow-[0_2px_12px_-4px_rgba(28,25,23,0.06)] sm:space-y-5 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none"
          >
            <div className="flex items-center gap-2 border-b border-stone-100 pb-2.5 sm:gap-2.5 sm:border-0 sm:pb-0">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-xs font-extrabold text-red-600 sm:h-7 sm:w-7">
                1
              </span>
              <h3 id="frozen-customer-section" className="text-sm font-bold text-slate-900 sm:text-lg sm:text-slate-800">
                Informasi Pemesan
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              <div className="space-y-1.5">
                <label htmlFor="frozen-name" className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 sm:gap-2 sm:text-sm">
                  <User className="h-3.5 w-3.5 text-red-600 sm:h-4 sm:w-4" />
                  <span>Nama Lengkap <span className="text-red-600">*</span></span>
                </label>
                <input
                  id="frozen-name"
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
                <label htmlFor="frozen-phone" className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 sm:gap-2 sm:text-sm">
                  <Phone className="h-3.5 w-3.5 text-red-600 sm:h-4 sm:w-4" />
                  <span>Nomor WhatsApp <span className="text-red-600">*</span></span>
                </label>
                <input
                  id="frozen-phone"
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
            </div>
          </section>

          <section
            aria-labelledby="frozen-product-section"
            className="space-y-4 rounded-2xl border border-stone-100 bg-white p-4 shadow-[0_2px_12px_-4px_rgba(28,25,23,0.06)] sm:space-y-6 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none"
          >
            <div className="flex items-center gap-2 border-b border-stone-100 pb-2.5 sm:gap-2.5 sm:border-0 sm:pb-0">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-xs font-extrabold text-red-600 sm:h-7 sm:w-7">
                2
              </span>
              <h3 id="frozen-product-section" className="text-sm font-bold text-slate-900 sm:text-lg sm:text-slate-800">
                Pilihan Produk &amp; Jumlah
              </h3>
            </div>

            {submissionError && (
              <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
                {submissionError}
              </p>
            )}

            <fieldset className="space-y-2.5">
              <legend className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 sm:gap-2 sm:text-sm">
                <Package className="h-3.5 w-3.5 text-red-600 sm:h-4 sm:w-4" />
                Pilih Produk <span className="font-normal text-slate-400">(Bisa pilih beberapa)</span>
              </legend>
              {products.length > 0 ? (
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  {products.map((product) => {
                    const isSelected = Object.prototype.hasOwnProperty.call(
                      formData.quantities,
                      product.id,
                    );

                    return (
                      <div key={product.id} className="relative">
                        <label htmlFor={`frozen-product-${product.id}`} className="block cursor-pointer">
                          <input
                            id={`frozen-product-${product.id}`}
                            type="checkbox"
                            name="productIds"
                            value={product.id}
                            checked={isSelected}
                            onChange={(event) => toggleProduct(product.id, event.target.checked)}
                            className="peer sr-only"
                          />
                          <span
                            className={`flex h-full min-h-32 flex-col justify-between gap-2 rounded-xl border-2 p-3 transition peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-red-600 sm:min-h-36 sm:rounded-2xl sm:p-4 ${
                              isSelected
                                ? "border-red-600 bg-red-50 shadow-[0_8px_20px_-6px_rgba(225,29,72,0.16)] sm:bg-red-50/40 sm:shadow-none"
                                : "border-stone-200 bg-white hover:border-red-200"
                            }`}
                          >
                            <span className="flex items-start justify-between gap-1.5">
                              <span className="pt-0.5 text-[13px] font-bold leading-snug text-slate-900 sm:text-sm">
                                {product.name}
                              </span>
                              <span
                                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-md border-2 transition sm:h-5 sm:w-5 ${
                                  isSelected
                                    ? "border-red-600 bg-red-600 text-white"
                                    : "border-stone-300 text-transparent"
                                }`}
                              >
                                <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                              </span>
                            </span>
                            <span className="line-clamp-1 text-[11px] leading-relaxed text-slate-500 sm:line-clamp-2 sm:text-xs">
                              {product.description}
                            </span>
                            <span className="flex items-baseline gap-1 border-t border-stone-100 pt-1.5 sm:pt-2.5">
                              <span className="text-[13px] font-extrabold text-red-600 sm:text-base">
                                {formatRupiah(product.price)}
                              </span>
                              <span className="text-[10px] text-slate-400 sm:text-xs">/unit</span>
                            </span>
                          </span>
                        </label>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm text-slate-600">
                  Belum ada produk frozen food yang tersedia.
                </p>
              )}
            </fieldset>

            <div className="space-y-2.5 border-t border-stone-100 pt-3 sm:space-y-3 sm:border-0 sm:pt-1">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-700 sm:text-sm">
                <h4>Jumlah tiap produk</h4>
                <span className="text-[11px] font-medium text-slate-400">Min. 1 /produk</span>
              </div>
              {selectedItems.length > 0 ? (
                <div className="space-y-2.5">
                  {selectedItems.map(({ product, subtotal }) => (
                    <NumberStepper
                      key={product.id}
                      id={`frozen-quantity-${product.id}`}
                      itemLabel={product.name}
                      label={
                        <div>
                          <p className="text-xs font-bold text-slate-800 sm:text-sm">{product.name}</p>
                          <p className="text-[11px] text-slate-500">
                            {formatRupiah(product.price)} /unit · Subtotal {formatRupiah(subtotal)}
                          </p>
                        </div>
                      }
                      value={formData.quantities[product.id]}
                      min={1}
                      step={1}
                      compact
                      required
                      onChange={(value) => setProductQuantity(product.id, value)}
                      onStep={(delta) => updateQuantity(product.id, delta)}
                    />
                  ))}
                </div>
              ) : (
                <p className="rounded-xl border border-dashed border-stone-300 bg-stone-50 px-3 py-3 text-xs text-slate-500">
                  Pilih satu atau beberapa produk untuk mengatur jumlahnya.
                </p>
              )}
            </div>
          </section>

          <section
            aria-labelledby="frozen-delivery-section"
            className="space-y-4 rounded-2xl border border-stone-100 bg-white p-4 shadow-[0_2px_12px_-4px_rgba(28,25,23,0.06)] sm:space-y-5 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none"
          >
            <div className="flex items-center gap-2 border-b border-stone-100 pb-2.5 sm:gap-2.5 sm:border-0 sm:pb-0">
              <div className="flex min-w-0 items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-xs font-extrabold text-red-600 sm:h-7 sm:w-7">
                  3
                </span>
                <h3 id="frozen-delivery-section" className="text-sm font-bold text-slate-900 sm:text-lg sm:text-slate-800">
                  Detail Pengiriman &amp; Lokasi
                </h3>
              </div>
              <span className="hidden shrink-0 items-center gap-1 text-[11px] font-medium text-slate-500 sm:inline-flex">
                <Bike className="h-3.5 w-3.5 text-orange-500" />
                Kurir instan
              </span>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="frozen-address" className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 sm:gap-2 sm:text-sm">
                <MapPin className="h-3.5 w-3.5 text-red-600 sm:h-4 sm:w-4" />
                <span>Alamat Lengkap Pengiriman <span className="text-red-600">*</span></span>
              </label>
              <textarea
                id="frozen-address"
                name="address"
                required
                rows={3}
                value={formData.address}
                onChange={handleChange}
                placeholder="Nama jalan, nomor rumah/blok, RT/RW, kelurahan, dan kecamatan..."
                className="w-full resize-none rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-3 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 sm:resize-y sm:bg-stone-50/80 sm:px-4"
              />
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="frozen-landmark" className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 sm:gap-2 sm:text-sm">
                  <Signpost className="h-3.5 w-3.5 text-orange-500 sm:h-4 sm:w-4" />
                  <span>
                    Patokan / Ciri Rumah <span className="font-normal text-slate-400">(Opsional)</span>
                  </span>
                </label>
                <input
                  id="frozen-landmark"
                  type="text"
                  name="landmark"
                  value={formData.landmark}
                  onChange={handleChange}
                  placeholder="Contoh: Pagar hitam depan masjid"
                  className="h-12 w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 sm:h-auto sm:bg-stone-50/80 sm:px-4 sm:py-3"
                />
                <p className="text-[11px] leading-tight text-slate-400">
                  Memudahkan kurir mengenali lokasi rumah.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="frozen-maps-link" className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 sm:gap-2 sm:text-sm">
                    <Link2 className="h-3.5 w-3.5 text-orange-500 sm:h-4 sm:w-4" />
                    <span>
                      Link Google Maps <span className="font-normal text-slate-400">(Opsional)</span>
                    </span>
                  </label>
                  {isMapsLinkReady && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" />
                      Titik lokasi siap
                    </span>
                  )}
                </div>
                <div className="relative flex items-center">
                  <input
                    id="frozen-maps-link"
                    type="url"
                    name="mapsLink"
                    inputMode="url"
                    value={formData.mapsLink}
                    onChange={handleChange}
                    placeholder="https://maps.app.goo.gl/..."
                    className="h-12 w-full rounded-xl border border-stone-200 bg-stone-50 pl-3.5 pr-24 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 sm:h-auto sm:bg-stone-50/80 sm:py-3"
                  />
                  <button
                    type="button"
                    onClick={handlePasteMapsLink}
                    className="absolute right-1.5 inline-flex items-center gap-1 rounded-lg bg-orange-50 px-2.5 py-1.5 text-[11px] font-semibold text-orange-700 transition hover:bg-orange-100 active:bg-orange-200"
                  >
                    <ClipboardPaste className="h-3 w-3" />
                    Tempel Link
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={handleUseCurrentLocation}
                    disabled={isLocating}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 shadow-sm transition hover:border-orange-300 hover:bg-orange-50/60 active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
                  >
                    <LocateFixed className={`h-3.5 w-3.5 text-orange-500 ${isLocating ? "animate-pulse" : ""}`} />
                    {isLocating ? "Mendeteksi titik GPS..." : "Gunakan Lokasi Saat Ini (GPS)"}
                  </button>
                  {locationFeedback && (
                    <p
                      role="status"
                      aria-live="polite"
                      className={`basis-full text-[11px] font-medium ${
                        locationFeedback.kind === "error"
                          ? "text-red-600"
                          : locationFeedback.kind === "success"
                            ? "text-emerald-700"
                            : "text-slate-500"
                      }`}
                    >
                      {locationFeedback.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="frozen-notes" className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 sm:gap-2 sm:text-sm">
                <MessageSquarePlus className="h-3.5 w-3.5 text-orange-500 sm:h-4 sm:w-4" />
                <span>
                  Catatan Tambahan <span className="font-normal text-slate-400">(Opsional)</span>
                </span>
              </label>
              <textarea
                id="frozen-notes"
                name="notes"
                rows={2}
                value={formData.notes}
                onChange={handleChange}
                placeholder="Tulis catatan untuk pesanan Anda (misal: titip di satpam, dll)..."
                className="w-full resize-none rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-3 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 sm:resize-y sm:bg-stone-50/80 sm:px-4"
              />
            </div>
          </section>

          <section
            aria-labelledby="frozen-summary-section"
            className="hidden rounded-2xl border border-amber-200/80 bg-linear-to-br from-amber-50 via-amber-50 to-orange-50/70 p-5 shadow-sm sm:block sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3
                id="frozen-summary-section"
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900/80"
              >
                <Receipt className="h-4 w-4 text-amber-700" />
                Ringkasan Pesanan
              </h3>
              <span className="rounded-full border border-amber-200/80 bg-white/80 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                {selectedItems.length} produk
              </span>
            </div>
            <div className="space-y-2.5 text-sm">
              {selectedItems.length > 0 ? (
                selectedItems.map(({ product, quantity, subtotal }) => (
                  <div key={product.id} className="flex items-center justify-between gap-3 text-slate-600">
                    <span>{product.name} × {quantity}</span>
                    <span className="font-semibold text-slate-800">{formatRupiah(subtotal)}</span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500">Belum ada produk yang dipilih.</p>
              )}
              <div className="my-3 border-t border-dashed border-amber-300/90" />
              <div className="flex items-center justify-between gap-3 pt-0.5">
                <div>
                  <span className="block text-base font-bold text-slate-900 sm:text-lg">Total pesanan</span>
                  <span className="text-[11px] text-slate-500">Belum termasuk biaya pengiriman</span>
                </div>
                <span className="text-xl font-extrabold tracking-tight text-red-600 sm:text-2xl">
                  {formatRupiah(total)}
                </span>
              </div>
            </div>
          </section>

          <div className="hidden space-y-3 pt-2 sm:block">
            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-6 py-4 text-base font-bold text-white shadow-[0_10px_25px_-5px_rgba(37,211,102,0.45)] transition-all duration-200 hover:bg-[#1ebe5d] hover:shadow-[0_14px_30px_-5px_rgba(37,211,102,0.55)] active:scale-[0.99]"
            >
              <Send className="h-5 w-5" />
              Pesan via WhatsApp
            </button>
            <p className="flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
              Pesanan Anda akan diteruskan ke WhatsApp untuk konfirmasi.
            </p>
          </div>
        </form>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-60 border-t border-amber-200/80 bg-white/95 shadow-[0_-10px_30px_-10px_rgba(28,25,23,0.12)] backdrop-blur-md sm:hidden">
        <div
          id="frozen-mobile-cost-breakdown"
          className={`${isBreakdownOpen ? "block" : "hidden"} space-y-2 border-b border-amber-200/70 bg-amber-50/95 px-4 pb-2.5 pt-3.5 text-xs`}
        >
          {selectedItems.length > 0 ? (
            selectedItems.map(({ product, quantity, subtotal }) => (
              <div key={product.id} className="flex items-center justify-between gap-3 text-slate-600">
                <span>{product.name} × {quantity}</span>
                <span className="font-semibold text-slate-800">{formatRupiah(subtotal)}</span>
              </div>
            ))
          ) : (
            <p className="text-slate-500">Belum ada produk yang dipilih.</p>
          )}
          <div className="flex items-center justify-between border-t border-dashed border-amber-300/80 pt-1.5 text-[11px] text-amber-800">
            <span className="font-semibold">Total pesanan</span>
            <span>*Belum termasuk biaya pengiriman</span>
          </div>
        </div>

        <div className="space-y-2.5 px-4 pb-3 pt-2.5">
          <button
            type="button"
            aria-expanded={isBreakdownOpen}
            aria-controls="frozen-mobile-cost-breakdown"
            onClick={() => setIsBreakdownOpen((isOpen) => !isOpen)}
            className="flex w-full items-center justify-between rounded-xl border border-amber-200/80 bg-amber-50 px-3.5 py-2 text-left transition hover:bg-amber-100/70"
          >
            <span>
              <span className="flex items-center gap-1 text-[11px] font-semibold text-amber-900/80">
                Total Pesanan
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
            form="frozenOrderForm"
            className="flex h-12 w-full touch-manipulation cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#22C55E] px-4 text-sm font-bold text-white shadow-[0_8px_20px_-4px_rgba(34,197,94,0.45)] transition active:scale-[0.98] active:bg-[#15803D]"
          >
            <Send className="h-4 w-4" />
            Pesan via WhatsApp
          </button>
          <p className="flex items-center justify-center gap-1 text-center text-[10px] leading-tight text-slate-500">
            <ShieldCheck className="h-3 w-3 shrink-0 text-green-600" />
            Pesanan Anda akan diteruskan ke WhatsApp untuk konfirmasi.
          </p>
        </div>
      </div>

      {isPreviewOpen && (
        <div
          className="fixed inset-0 z-70 flex flex-col justify-end bg-slate-900/60 backdrop-blur-sm sm:items-center sm:justify-center sm:p-4"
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
            aria-labelledby="frozen-preview-title"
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
                  <h3 id="frozen-preview-title" className="text-base font-bold leading-tight">
                    Pratinjau Pesan WhatsApp
                  </h3>
                  <p className="text-[11px] text-emerald-100">
                    Periksa kembali alamat dan titik lokasi sebelum dikirim
                  </p>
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
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(previewMessage)}`}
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
