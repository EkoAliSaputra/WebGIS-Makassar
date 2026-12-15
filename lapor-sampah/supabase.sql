-- =====================================================================
-- Lapor Sampah Makassar — skema database Supabase
-- Jalankan sekali di Supabase: SQL Editor > New query > tempel > Run.
-- =====================================================================

-- 1. Tabel laporan ------------------------------------------------------
create table if not exists public.laporan (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  lat         double precision not null check (lat between -5.40 and -4.85),
  lng         double precision not null check (lng between 118.95 and 119.65),
  kelurahan   text check (char_length(kelurahan) <= 80),
  kecamatan   text check (char_length(kecamatan) <= 80),
  jenis       text not null check (jenis in ('plastik','organik','campuran','b3','puing','lain')),
  volume      text not null check (volume in ('kantong','gerobak','pickup','truk')),
  tipe        text not null check (tipe in ('jalan','kanal','pantai','lahan','pasar','mukim')),
  keterangan  text check (char_length(keterangan) <= 400),
  foto_url    text check (foto_url is null or foto_url like 'https://%'),
  status      text not null default 'baru' check (status in ('baru','verif','proses','selesai','tolak')),
  catatan     text check (char_length(catatan) <= 200),
  status_at   timestamptz
);
create index if not exists laporan_created_idx on public.laporan (created_at desc);

-- 2. Daftar akun pengelola (yang boleh mengubah status / menghapus) -----
create table if not exists public.pengelola (
  user_id uuid primary key references auth.users (id) on delete cascade,
  nama    text
);

create or replace function public.is_pengelola()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.pengelola where user_id = auth.uid());
$$;

-- 3. Row Level Security -----------------------------------------------
alter table public.laporan   enable row level security;
alter table public.pengelola enable row level security;

drop policy if exists "semua orang melihat laporan" on public.laporan;
create policy "semua orang melihat laporan" on public.laporan
  for select using (true);

-- Warga (tanpa login) hanya boleh MENAMBAH laporan baru berstatus 'baru'.
drop policy if exists "warga menambah laporan" on public.laporan;
create policy "warga menambah laporan" on public.laporan
  for insert to anon, authenticated
  with check (status = 'baru' and catatan is null and status_at is null);

drop policy if exists "pengelola mengubah laporan" on public.laporan;
create policy "pengelola mengubah laporan" on public.laporan
  for update to authenticated using (public.is_pengelola()) with check (public.is_pengelola());

drop policy if exists "pengelola menghapus laporan" on public.laporan;
create policy "pengelola menghapus laporan" on public.laporan
  for delete to authenticated using (public.is_pengelola());

drop policy if exists "pengelola melihat dirinya" on public.pengelola;
create policy "pengelola melihat dirinya" on public.pengelola
  for select to authenticated using (user_id = auth.uid());

-- 4. Batas sederhana anti-spam: maks. 30 laporan per 10 menit di seluruh sistem
create or replace function public.batasi_laporan()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.laporan where created_at > now() - interval '10 minutes') >= 30 then
    raise exception 'Terlalu banyak laporan dalam waktu singkat, coba lagi nanti.';
  end if;
  return new;
end $$;
drop trigger if exists trg_batasi_laporan on public.laporan;
create trigger trg_batasi_laporan before insert on public.laporan
  for each row execute function public.batasi_laporan();

-- 5. Penyimpanan foto (bucket publik, hanya JPEG, maks. 2 MB) -----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('foto', 'foto', true, 2097152, array['image/jpeg'])
on conflict (id) do update set public = true, file_size_limit = 2097152, allowed_mime_types = array['image/jpeg'];

drop policy if exists "warga mengunggah foto" on storage.objects;
create policy "warga mengunggah foto" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'foto');

drop policy if exists "pengelola menghapus foto" on storage.objects;
create policy "pengelola menghapus foto" on storage.objects
  for delete to authenticated using (bucket_id = 'foto' and public.is_pengelola());

-- 6. Pembaruan langsung (realtime) di peta -----------------------------
do $$ begin
  alter publication supabase_realtime add table public.laporan;
exception when duplicate_object then null; end $$;

-- 7. SETELAH membuat akun pengelola di Authentication > Users,
--    daftarkan akun itu (ganti email di bawah):
-- insert into public.pengelola (user_id, nama)
-- select id, 'Admin DLH' from auth.users where email = 'admin@contoh.id';
