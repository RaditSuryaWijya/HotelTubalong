# Hotel Tubalong Syariah Taliwang — Direct Booking Website

Website resmi **Direct Booking** untuk **Hotel Tubalong Syariah Taliwang** (Jl. Jend. Sudirman No. 111, Taliwang, Kabupaten Sumbawa Barat, NTB), dibangun dengan Next.js (App Router), TypeScript, Tailwind CSS, dan konfigurasi Docker siap produksi.

## Menjalankan dengan Docker (Produksi)

Pastikan Docker dan Docker Compose sudah terpasang, lalu jalankan:

```bash
docker compose up -d --build
```

Website akan berjalan pada `http://localhost:3000`.

Untuk menghentikan container:

```bash
docker compose down
```

## Pengelolaan Data Kamar, Harga & Kebijakan

Admin hotel dapat memperbarui tarif kamar, tipe kamar, deskripsi, jam check-in/out, serta kebijakan syariah langsung melalui file:

- `src/data/rooms.json` — Daftar tipe kamar (`Standard Single`, `Standard Twin`, `Deluxe Family`), harga per malam, kapasitas, fasilitas, dan info kontak hotel.
- `src/data/hotel.ts` — Data keunggulan direct booking, fasilitas umum, landmark terdekat, dan ulasan tamu.

## Mengganti Logo & Foto

- **Foto Kamar & Hero**: Ganti file di folder `public/images/` (`hero-hotel.jpg`, `room-single.jpg`, `room-twin.jpg`, `room-deluxe.jpg`).
- **Logo Monogram**: Komponen logo berada di `src/components/BrandLogo.tsx` dan dapat diganti dengan file gambar logo resmi hotel.
