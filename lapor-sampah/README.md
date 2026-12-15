# Lapor Sampah Makassar

WebGIS partisipatif untuk melaporkan dan memantau sebaran sampah liar di Kota Makassar.
Warga menandai lokasi (klik peta atau GPS), memilih jenis dan jumlah sampah, melampirkan foto;
pengelola memverifikasi dan memperbarui status sampai lokasi bersih.

## Fitur
- Formulir lapor: lokasi (klik peta / **Lokasi saya**), jenis, perkiraan jumlah, tipe lokasi, keterangan, foto.
  Kelurahan dan kecamatan terisi otomatis dari batas wilayah.
- Tiga tampilan: titik per status, peta panas, dan jumlah laporan per kelurahan.
- Peta dasar gratis: CARTO Positron, OpenStreetMap, citra satelit Esri (+ label), OpenTopoMap.
- Status: Dilaporkan → Diverifikasi → Sedang ditangani → Sudah bersih (atau Ditolak / duplikat), dengan catatan tindak lanjut.
- Statistik per kecamatan, kelurahan, jenis, tipe lokasi; ekspor GeoJSON / CSV untuk QGIS.
- QR code halaman untuk dicetak dan ditempel di lapangan.
- Tanpa Supabase pun halaman berjalan dalam **mode demo** (data tersimpan di browser saja).

## Menyiapkan Supabase (± 10 menit, gratis)
1. Daftar di <https://supabase.com> → **New project** (region terdekat: Singapore).
2. Buka **SQL Editor → New query**, tempel seluruh isi `supabase.sql`, klik **Run**.
3. Buka **Project Settings → API**, salin **Project URL** dan kunci **anon / publishable**
   ke `config.js`:
   ```js
   window.LAPOR_CONFIG = {
     SUPABASE_URL: 'https://xxxx.supabase.co',
     SUPABASE_ANON_KEY: 'eyJ...',
     BUCKET_FOTO: 'foto'
   };
   ```
   Kunci anon memang aman ditaruh di halaman publik: hak akses diatur oleh Row Level Security.
   **Jangan pernah** menaruh kunci `service_role` di sini.
4. Buat akun pengelola: **Authentication → Users → Add user** (email + kata sandi, centang *Auto confirm*).
5. Daftarkan akun itu sebagai pengelola di SQL Editor:
   ```sql
   insert into public.pengelola (user_id, nama)
   select id, 'Admin DLH' from auth.users where email = 'admin@contoh.id';
   ```
6. Di **Authentication → URL Configuration**, isi *Site URL* dengan alamat GitHub Pages Anda.

## Menerbitkan di GitHub Pages
Repo → **Settings → Pages** → *Deploy from a branch* → `main` / `(root)`.
Halaman tersedia di `https://<username>.github.io/WebGIS-Makassar/lapor-sampah/`.
GPS ("Lokasi saya") hanya berfungsi lewat HTTPS, dan GitHub Pages sudah HTTPS.

## Keamanan dan privasi
- Warga tidak perlu login, dan tidak ada nama atau kontak yang disimpan.
- Warga hanya bisa **menambah** laporan berstatus "Dilaporkan"; mengubah status dan menghapus hanya untuk akun di tabel `pengelola`.
- Pembatas spam sederhana: maksimal 30 laporan per 10 menit untuk seluruh sistem (ubah di `supabase.sql`),
  ditambah jeda 20 detik per pengirim di halaman. Untuk skala kota, pertimbangkan Cloudflare Turnstile.
- Foto: hanya JPEG ≤ 2 MB, diperkecil otomatis di HP sebelum diunggah. Pengelola sebaiknya menolak foto yang menampilkan wajah atau pelat nomor.

## Atribusi peta dasar
- © kontributor OpenStreetMap (ODbL); © CARTO; OpenTopoMap (CC-BY-SA).
- Citra satelit: Esri, Maxar, Earthstar Geographics, dan GIS User Community. Untuk aplikasi resmi/komersial,
  gunakan ArcGIS Location Platform dengan API key sesuai ketentuan Esri.
- Google Maps sengaja tidak dipakai: memanggil tile Google tanpa Map Tiles API resmi melanggar ketentuan layanan Google.

## Berkas
| Berkas | Isi |
|---|---|
| `index.html` | Aplikasi (Leaflet + Supabase JS) |
| `config.js` | Alamat dan kunci publik Supabase |
| `kelurahan.json` | Batas 153 kelurahan (disederhanakan dari `../layers/`) |
| `supabase.sql` | Tabel, aturan akses, bucket foto, realtime |
