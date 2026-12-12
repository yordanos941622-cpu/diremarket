-- DireGebeya Round 1 database changes.
-- Paste ONLY this file into the Supabase SQL editor and press Run once.
-- Safe to run more than once. Supersedes shop-management-migration.sql (do not run that one).

-- 1. Visitors can read the site settings (feature switches, hero text, announcement).
create or replace function public.public_settings() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_object_agg(setting_key, setting_value), '{}'::jsonb)
  from platform_settings
  where setting_key in ('free_posts_individual','free_posts_merchant','announcement_text',
                        'listing_rules','payment_instructions','site_content');
$$;
grant execute on function public.public_settings() to anon, authenticated;

-- 2. Shop settings column (hours, pickup note, announcement, pinned products).
alter table public.shops add column if not exists settings jsonb not null default '{}'::jsonb;

-- 3. Owners can read their own shops (including pending ones) and their own listings (including sold or removed).
drop policy if exists "shops owner read own" on public.shops;
create policy "shops owner read own" on public.shops for select to authenticated
  using (owner_id = auth.uid());

drop policy if exists "products owner read own" on public.products;
create policy "products owner read own" on public.products for select to authenticated
  using (seller_id = auth.uid());

-- 4. Owners can change their own listings (price, status, removal).
drop policy if exists "products owner update own" on public.products;
create policy "products owner update own" on public.products for update to authenticated
  using (seller_id = auth.uid()) with check (seller_id = auth.uid());

-- 5. Advanced shop fields (settings, logo, cover) need an admin or a currently verified shop.
create or replace function public.guard_shop_advanced() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or public.is_active_admin() then
    return new;
  end if;
  if (new.settings is distinct from old.settings
      or new.logo_path is distinct from old.logo_path
      or new.cover_path is distinct from old.cover_path)
     and not (old.verification_status = 'verified'
              and (old.verified_until is null or old.verified_until > now())) then
    raise exception 'Advanced shop settings require verification' using errcode = '42501';
  end if;
  return new;
end $$;

drop trigger if exists guard_shop_advanced_trg on public.shops;
create trigger guard_shop_advanced_trg before update on public.shops
  for each row execute function public.guard_shop_advanced();

-- 6. Product images: public to read, owners can upload and delete only in their own folder.
insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true)
  on conflict (id) do update set public = true;

drop policy if exists "product images public read" on storage.objects;
create policy "product images public read" on storage.objects for select
  using (bucket_id = 'product-images');

drop policy if exists "product images owner upload" on storage.objects;
create policy "product images owner upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'product-images' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "product images owner delete" on storage.objects;
create policy "product images owner delete" on storage.objects for delete to authenticated
  using (bucket_id = 'product-images' and (storage.foldername(name))[1] = auth.uid()::text);
