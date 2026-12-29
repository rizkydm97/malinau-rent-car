insert into storage.buckets (id, name, public) values ('rental-video', 'rental-video', true)
on conflict (id) do nothing;

create policy rental_video_admin on storage.objects for all to authenticated
using (bucket_id = 'rental-video' and public.rental_is_admin())
with check (bucket_id = 'rental-video' and public.rental_is_admin());
