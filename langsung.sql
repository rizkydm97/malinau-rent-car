-- Jalankan sekali di Supabase > SQL Editor: menambah bintang dan membuat kiriman pelanggan langsung tampil.
alter table rental_testimoni add column if not exists rating smallint check (rating between 1 and 5);
drop policy if exists baca_publik on rental_testimoni;
create policy baca_publik on rental_testimoni for select to anon, authenticated using (true);
grant select on rental_testimoni to anon;
