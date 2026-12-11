# BAKSO UDA

Website profil, katalog frozen food, dan pemesanan catering untuk BAKSO UDA. Dibangun dengan Next.js App Router dan Tailwind CSS.

## Fitur

- Beranda dengan profil layanan, keunggulan produk, dan ajakan pemesanan.
- Katalog frozen food beserta filter dan pemesanan WhatsApp.
- Pilihan paket catering beserta harga, minimum pesanan, dan daftar menu.
- Form pemesanan catering dan frozen food.
- Tampilan responsif untuk desktop dan perangkat mobile.
- Navigasi dan komponen ikon menggunakan Lucide React.

## Teknologi

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React
- ESLint

## Struktur Proyek

```text
src/
├── app/
│   ├── about/
│   ├── catering/
│   ├── frozen-food/
│   ├── layout.tsx
│   └── page.tsx
├── components/
├── data/
└── app/globals.css
public/
└── images/
```

## Persyaratan

- Node.js 20.9 atau lebih baru
- npm

## Menjalankan Secara Lokal

1. Instal dependency:

   ```bash
   npm install
   ```

2. Jalankan development server:

   ```bash
   npm run dev
   ```

3. Buka `http://localhost:3000`.

## Perintah yang Tersedia

```bash
npm run dev     # Menjalankan development server
npm run build   # Membuat production build
npm run start   # Menjalankan hasil production build
npm run lint    # Menjalankan ESLint
```

Untuk memvalidasi instalasi bersih dan build seperti lingkungan CI:

```bash
npm ci
npm run build
```

## Build untuk Produksi

```bash
npm run build
npm run start
```

Build statis Next.js akan dibuat oleh perintah `next build`. Pastikan semua aset pada `public/images/` tersedia dan semua import dependency sudah tercantum di `package.json`.

## Deploy ke Vercel

1. Push perubahan ke branch yang digunakan proyek Vercel:

   ```bash
   git add package.json package-lock.json
   git commit -m "Update dependencies"
   git push origin main
   ```

2. Hubungkan repository GitHub ke Vercel atau gunakan CLI:

   ```bash
   npx vercel
   ```

3. Pastikan pengaturan Vercel menggunakan:
   - Framework: `Next.js`
   - Root Directory: `./`
   - Install Command: `npm ci`
   - Build Command: `npm run build`

Jangan menghapus `package-lock.json` tanpa alasan. Jika dependency berubah, sinkronkan lockfile dengan:

```bash
npm install
npm ci
npm run build
```

## Troubleshooting

### Cannot resolve 'lucide-react'

Pastikan dependency tersimpan di `package.json` dan lockfile diperbarui:

```bash
npm install lucide-react
npm ci
npm run build
```

### Peringatan ESLint deprecated

Peringatan seperti `eslint@9.39.5: This version is no longer supported` menandakan versi ESLint lama atau tidak lagi didukung. Peringatan ini tidak selalu menghentikan build. Perbarui paket ESLint dan `eslint-config-next` secara bersama-sama setelah proyek siap diuji.

### Peringatan install-scripts

Peringatan bahwa `unrs-resolver` memiliki install script yang belum disetujui berasal dari kebijakan npm yang membatasi skrip postinstall. Jangan menyetujui skrip tanpa memeriksa paketnya terlebih dahulu. Peringatan ini sendiri tidak selalu menjadi penyebab kegagalan build.
