-- Jalankan sekali di Supabase > SQL Editor. Tempat kiriman testimoni pelanggan pelanggan (langsung tampil).
create table rental_testimoni (
  id bigint generated always as identity primary key,
  nama text not null check (char_length(nama) between 1 and 60),
  cerita text not null check (char_length(cerita) between 1 and 600),
  foto text check (foto is null or (char_length(foto) < 400000 and foto ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$')),
  rating smallint check (rating between 1 and 5),
  dibuat timestamptz default now()
);
alter table rental_testimoni enable row level security;
-- siapa pun boleh mengirim dan membaca, hanya admin yang boleh menghapus
create policy kirim on rental_testimoni for insert to anon, authenticated with check (true);
create policy admin_baca on rental_testimoni for select to authenticated using (rental_is_admin());
create policy admin_hapus on rental_testimoni for delete to authenticated using (rental_is_admin());
grant insert on rental_testimoni to anon, authenticated;
grant select, delete on rental_testimoni to authenticated;
create policy baca_publik on rental_testimoni for select to anon, authenticated using (true);
grant select on rental_testimoni to anon;
