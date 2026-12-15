# WebGIS Batas Administrasi Kota Makassar

Peta interaktif batas **15 kecamatan** dan **153 kelurahan** Kota Makassar, Sulawesi Selatan.
Dibuat di QGIS dan diekspor dengan [qgis2web](https://github.com/qgis2web/qgis2web) (OpenLayers).

## Fitur
- Poligon kelurahan diwarnai per kecamatan, dengan legenda.
- Klik wilayah untuk melihat kelurahan, kecamatan, luas (ha) dan sumber data.
- Label nama kelurahan muncul otomatis saat peta diperbesar.
- Pilihan peta dasar: OpenStreetMap, CARTO Positron, OpenTopoMap.
- Pencarian alamat (Nominatim OSM), lokasi saya, dan pengukur jarak.

## Aplikasi Lapor Sampah
Folder [`lapor-sampah/`](lapor-sampah/) berisi WebGIS partisipatif untuk melaporkan sebaran sampah liar
(form lapor dengan GPS dan foto, peta panas, statistik, status penanganan). Lihat [panduannya](lapor-sampah/README.md).

## Cara membuka
- **Lokal:** klik dua kali `index.html` (tidak perlu server).
- **Online (GitHub Pages):** Settings → Pages → Source: *Deploy from a branch* → branch `main`, folder `/ (root)`.
  Peta akan tersedia di `https://<username>.github.io/WebGIS-Makassar/`.

## Struktur
| Folder / file | Isi |
|---|---|
| `index.html` | Halaman utama |
| `layers/` | Data GeoJSON batas kelurahan dan konfigurasi layer |
| `styles/` | Simbologi, label dan gambar legenda |
| `resources/` | Pustaka OpenLayers, qgis2web dan plugin |

## Sumber data
Batas wilayah: *Data Penetapan Peta Dasar Edisi 2021 yang dilakukan Penyesuaian*.
Peta dasar © kontributor OpenStreetMap, CARTO, OpenTopoMap.

## Catatan perbaikan data
- Fitur "Barang Caddi" (pulau-pulau terluar) digabung ke Kelurahan **Barrang Caddi**.
- "kelurahan Kodingareng" diseragamkan menjadi **Kodingareng**.
- Kolom duplikat (`OBJECTID_1`, `Shape_Leng`, `Shape_Length`) dihapus; luas ditampilkan dalam hektare (`LUAS_HA`).
