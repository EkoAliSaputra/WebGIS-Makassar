// Konfigurasi Lapor Sampah Makassar
// Isi dua nilai di bawah dari Supabase: Project Settings > API.
// Kunci "anon/publishable" memang boleh ada di halaman publik; keamanan data
// diatur oleh Row Level Security di supabase.sql.
// Selama kosong, halaman berjalan dalam MODE DEMO (data hanya tersimpan di browser).
window.LAPOR_CONFIG = {
  SUPABASE_URL: '',
  SUPABASE_ANON_KEY: '',
  BUCKET_FOTO: 'foto'
};
