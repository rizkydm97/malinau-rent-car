create table rental_konten (kunci text primary key, nilai text);
create table rental_pesanan (kode text primary key, data jsonb not null, dibuat timestamptz default now());
create table rental_admins (id uuid primary key references auth.users on delete cascade);
alter table rental_konten enable row level security;
alter table rental_pesanan enable row level security;
alter table rental_admins enable row level security;

create function rental_is_admin() returns boolean language sql security definer set search_path=public
as $$ select exists(select 1 from rental_admins where id=auth.uid()) $$;

create policy baca on rental_konten for select using (true);
create policy tulis on rental_konten for all using (rental_is_admin()) with check (rental_is_admin());
create policy admin_semua on rental_pesanan for all using (rental_is_admin()) with check (rental_is_admin());

create function rental_kirim_pesanan(p jsonb) returns void language sql security definer set search_path=public
as $$ insert into rental_pesanan(kode,data)
  values (p->>'kode', (p - 'bayar') || '{"status":"Menunggu"}') on conflict do nothing $$;

create function rental_cek_pesanan(p_kode text) returns jsonb language sql security definer set search_path=public
as $$ select data - 'nik' - 'berkas' from rental_pesanan where kode=p_kode $$;

create function rental_batal_pesanan(p_kode text) returns void language sql security definer set search_path=public
as $$ update rental_pesanan set data=data||'{"status":"Batal"}' where kode=p_kode and data->>'status'='Menunggu' $$;

create function rental_unggah_berkas(p_kode text, p_berkas jsonb) returns void language sql security definer set search_path=public
as $$ update rental_pesanan set data=jsonb_set(data,'{berkas}',coalesce(data->'berkas','{}')||p_berkas)
  where kode=p_kode and data->>'status' in ('Menunggu','Dikonfirmasi') $$;

create function rental_jadwal(kecuali text[]) returns table(unit text, mulai text, akhir text, status text)
language sql security definer set search_path=public
as $$ select data->>'unit', data->>'mulai', data->>'akhir', data->>'status' from rental_pesanan
  where data->>'status' not in ('Batal','Selesai') and not (kode = any(kecuali)) $$;

-- Setelah membuat user admin di Authentication > Users, jalankan (ganti emailnya):
-- insert into rental_admins select id from auth.users where email='emailkamu@contoh.com';

-- Izin akses Data API (wajib di project Supabase baru)
grant select on rental_konten to anon;
grant select, insert, update, delete on rental_konten, rental_pesanan to authenticated;
grant execute on function rental_is_admin(), rental_kirim_pesanan(jsonb), rental_cek_pesanan(text), rental_batal_pesanan(text), rental_unggah_berkas(text,jsonb), rental_jadwal(text[]) to anon, authenticated;
