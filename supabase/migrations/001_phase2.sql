-- ============================================================
-- Spice Route — Phase 2 migration
-- Run in Supabase Dashboard → SQL Editor (whole file at once).
-- All prices are whole PKR integers.
-- ============================================================

-- ---------- Helper: admin check (security definer avoids RLS recursion) ----------
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ---------- Profiles (role lives here; row auto-created on signup) ----------
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  role text not null default 'customer' check (role in ('admin', 'customer')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users read own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, role) values (new.id, 'customer');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Restaurant settings (single row) ----------
create table public.restaurant_settings (
  id int primary key default 1 check (id = 1),
  name text not null default 'Spice Route',
  tagline text not null default 'Har zaiqa. Ek hi safar.',
  logo_url text,
  city text not null default 'Karachi',
  phone text not null default '+92 300 0000000',
  whatsapp text not null default '923000000000',
  email text not null default 'hello@spiceroute.example',
  address text not null default 'Shop 12, Main Boulevard, Clifton, Karachi',
  hours text not null default '12:00 PM – 12:00 AM, har din',
  delivery_charge int not null default 150 check (delivery_charge >= 0),
  free_delivery_above int not null default 2000 check (free_delivery_above >= 0),
  currency text not null default 'PKR',
  currency_symbol text not null default 'Rs',
  hero_description text not null default 'Burgers se Biryani tak, BBQ se Karahi tak. Taaza ingredients, asli masalon aur tez delivery, sab ek hi jagah.',
  stats jsonb not null default '[{"value":"9","label":"Cuisines"},{"value":"30 min","label":"Delivery"},{"value":"4.8","label":"Rating"}]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.restaurant_settings enable row level security;

create policy "Public read settings"
  on public.restaurant_settings for select using (true);

create policy "Admin update settings"
  on public.restaurant_settings for update using (public.is_admin());

-- ---------- Categories ----------
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  sort_order int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.categories enable row level security;

create policy "Public read categories"
  on public.categories for select using (true);

create policy "Admin insert categories"
  on public.categories for insert with check (public.is_admin());

create policy "Admin update categories"
  on public.categories for update using (public.is_admin());

create policy "Admin delete categories"
  on public.categories for delete using (public.is_admin());

-- ---------- Menu items ----------
create table public.menu_items (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories on delete restrict,
  name text not null,
  description text not null default '',
  price int not null check (price >= 0),
  discount_price int check (discount_price >= 0),
  image text not null default '',
  video text,
  featured boolean not null default false,
  best_seller boolean not null default false,
  available boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  constraint discount_lower_than_price check (discount_price is null or discount_price < price)
);

alter table public.menu_items enable row level security;

create policy "Public read menu items"
  on public.menu_items for select using (true);

create policy "Admin insert menu items"
  on public.menu_items for insert with check (public.is_admin());

create policy "Admin update menu items"
  on public.menu_items for update using (public.is_admin());

create policy "Admin delete menu items"
  on public.menu_items for delete using (public.is_admin());

create index menu_items_category_idx on public.menu_items (category_id);

-- ---------- Coupons (no public read: codes must not be enumerable) ----------
create table public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  discount_type text not null check (discount_type in ('percent', 'fixed')),
  value int not null check (value > 0),
  min_order int not null default 0 check (min_order >= 0),
  expires_at timestamptz,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.coupons enable row level security;

create policy "Admin read coupons"
  on public.coupons for select using (public.is_admin());

create policy "Admin insert coupons"
  on public.coupons for insert with check (public.is_admin());

create policy "Admin update coupons"
  on public.coupons for update using (public.is_admin());

create policy "Admin delete coupons"
  on public.coupons for delete using (public.is_admin());

-- ---------- Orders (checkout lands in Phase 3; admin list is ready now) ----------
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled')),
  customer_name text not null,
  phone text not null,
  address text not null,
  notes text,
  payment_method text not null default 'cod',
  coupon_code text,
  subtotal int not null default 0,
  discount int not null default 0,
  delivery_charge int not null default 0,
  total int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders on delete cascade,
  menu_item_id uuid references public.menu_items on delete set null,
  name text not null,
  unit_price int not null,
  quantity int not null check (quantity > 0)
);

alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Public checkout (Phase 3) inserts orders; nobody may read orders with the public key.
create policy "Public create orders"
  on public.orders for insert with check (true);

create policy "Admin read orders"
  on public.orders for select using (public.is_admin());

create policy "Admin update orders"
  on public.orders for update using (public.is_admin());

create policy "Admin delete orders"
  on public.orders for delete using (public.is_admin());

create policy "Public create order items"
  on public.order_items for insert with check (true);

create policy "Admin read order items"
  on public.order_items for select using (public.is_admin());

create index order_items_order_idx on public.order_items (order_id);
create index orders_created_idx on public.orders (created_at desc);

-- ---------- Storage bucket for menu photos / videos ----------
insert into storage.buckets (id, name, public)
values ('menu-media', 'menu-media', true)
on conflict (id) do nothing;

create policy "Public read menu media"
  on storage.objects for select using (bucket_id = 'menu-media');

create policy "Admin upload menu media"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'menu-media' and public.is_admin());

create policy "Admin update menu media"
  on storage.objects for update to authenticated
  using (bucket_id = 'menu-media' and public.is_admin());

create policy "Admin delete menu media"
  on storage.objects for delete to authenticated
  using (bucket_id = 'menu-media' and public.is_admin());

-- ---------- Seed: settings row + data from the old hardcoded menu ----------
insert into restaurant_settings (id) values (1) on conflict (id) do nothing;

insert into categories (name, sort_order) values
  ('Biryani', 1), ('Burgers', 2), ('Pizza', 3), ('Karahi', 4), ('BBQ', 5),
  ('Pakistani', 6), ('Chinese', 7), ('Desserts', 8), ('Drinks', 9)
on conflict (name) do nothing;

insert into menu_items (category_id, name, description, price, discount_price, image, video, featured, best_seller, sort_order)
select c.id, v.name, v.description, v.price, v.discount_price, v.image, v.video, v.featured, v.best_seller, v.sort_order
from (values
  ('Biryani',   'Chicken Biryani',     'Basmati chawal, dum par pakti hui, bhuna masala ke saath.',            450,  399,  '/images/biryani.jpg', '/images/biryani.mp4',   true,  true,  1),
  ('Burgers',   'Zinger Burger',       'Crispy chicken fillet, cheese aur special sauce.',                      520,  null, '/images/burger.jpg',  '/images/burger.mp4',    true,  false, 2),
  ('Pizza',     'Chicken Tikka Pizza', 'Smoky tikka, capsicum aur mozzarella, stone-baked.',                    1100, 990,  '/images/pizza.jpg',   '/images/pizza.mp4',     false, false, 3),
  ('Karahi',    'Chicken Karahi',      'Tamatar, adrak aur hari mirch ke saath, dheemi aanch par.',             1200, 1050, '/images/karahi.jpg',  '/images/karahi.mp4',    true,  false, 4),
  ('BBQ',       'Seekh Kebab',         'Charcoal par bhuney hue, 6 pieces, mint chutney ke saath.',             750,  null, '/images/bbq.jpg',     '/images/bbq.mp4',       true,  false, 5),
  ('Pakistani', 'Beef Nihari',         'Dheemi aanch par pakti rich nihari, naan ke saath.',                    850,  null, '/images/nihari.jpg',  '/images/nihari.mp4',    true,  false, 6),
  ('Chinese',   'Chicken Manchurian',  'Crispy chicken, spicy manchurian sauce aur spring onion.',              500,  null, '/images/chinese.jpg', '/images/chinese.mp4',   false, false, 7),
  ('Desserts',  'Chocolate Lava Cake', 'Garam chocolate center ke saath, vanilla ice cream.',                   400,  null, '/images/dessert.jpg', '/images/dessert.mp4',   false, false, 8),
  ('Drinks',    'Mint Margarita',      'Taaza pudina, lemon aur soda. Thandi aur refreshing.',                  200,  null, '/images/drink.jpg',   '/images/drink.mp4',     false, false, 9)
) as v(cat, name, description, price, discount_price, image, video, featured, best_seller, sort_order)
join categories c on c.name = v.cat
where not exists (select 1 from menu_items m where m.name = v.name);

-- ============================================================
-- STEP 2 (run AFTER you sign up on /admin/login):
-- Replace the email below with your admin email, then run only
-- this one statement:
--
-- update public.profiles set role = 'admin'
-- where id = (select id from auth.users where email = 'YOUR_EMAIL_HERE');
-- ============================================================
