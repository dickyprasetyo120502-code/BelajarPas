# BelajarPas – Kuis Gaya Belajar

Aplikasi web interaktif untuk membantu siswa SMA dan mahasiswa mengenali kecenderungan gaya belajar mereka (**Visual**, **Auditori**, atau **Kinestetik**). Seluruh proses berjalan di sisi frontend tanpa backend atau database.

## Teknologi yang Digunakan

- React.js
- Vite
- Tailwind CSS
- Lucide React

## Cara Menjalankan di Lokal

1. Pastikan Node.js sudah terpasang di perangkatmu.
2. Instal seluruh dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
4. Buka URL lokal yang muncul di terminal (biasanya `http://localhost:5173`).

## Build Produksi & Deploy ke Vercel

Untuk membuat build produksi secara lokal:

```bash
npm run build
```

Project ini sudah dilengkapi `vercel.json` sehingga dapat langsung di-deploy ke Vercel melalui GitHub atau Vercel CLI (`vercel`).
