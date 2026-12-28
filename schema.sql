create table konten (kunci text primary key, nilai text);
create table pesanan (kode text primary key, data jsonb not null, dibuat timestamptz default now());
create table admins (id uuid primary key references auth.users on delete cascade);
alter table konten enable row level security;
alter table pesanan enable row level security;
alter table admins enable row level security;

create function is_admin() returns boolean language sql security definer set search_path=public
as $$ select exists(select 1 from admins where id=auth.uid()) $$;

create policy baca on konten for select using (true);
create policy tulis on konten for all using (is_admin()) with check (is_admin());
create policy admin_semua on pesanan for all using (is_admin()) with check (is_admin());

create function kirim_pesanan(p jsonb) returns void language sql security definer set search_path=public
as $$ insert into pesanan(kode,data)
  values (p->>'kode', (p - 'bayar') || '{"status":"Menunggu"}') on conflict do nothing $$;

create function cek_pesanan(p_kode text) returns jsonb language sql security definer set search_path=public
as $$ select data - 'nik' - 'berkas' from pesanan where kode=p_kode $$;

create function batal_pesanan(p_kode text) returns void language sql security definer set search_path=public
as $$ update pesanan set data=data||'{"status":"Batal"}' where kode=p_kode and data->>'status'='Menunggu' $$;

create function unggah_berkas(p_kode text, p_berkas jsonb) returns void language sql security definer set search_path=public
as $$ update pesanan set data=jsonb_set(data,'{berkas}',coalesce(data->'berkas','{}')||p_berkas)
  where kode=p_kode and data->>'status' in ('Menunggu','Dikonfirmasi') $$;

create function jadwal(kecuali text[]) returns table(unit text, mulai text, akhir text, status text)
language sql security definer set search_path=public
as $$ select data->>'unit', data->>'mulai', data->>'akhir', data->>'status' from pesanan
  where data->>'status' not in ('Batal','Selesai') and not (kode = any(kecuali)) $$;

-- Setelah membuat user admin di Authentication > Users, jalankan (ganti emailnya):
-- insert into admins select id from auth.users where email='emailkamu@contoh.com';

-- Izin akses Data API (wajib di project Supabase baru)
grant select on konten to anon;
grant select, insert, update, delete on konten, pesanan to authenticated;
grant execute on all functions in schema public to anon, authenticated;
