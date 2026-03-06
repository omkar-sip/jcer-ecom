-- ============================================================
-- JCER Shop — Initial Database Schema
-- ============================================================

-- 1. PROFILES (extends Supabase auth.users)
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  role        text not null check (role in ('student', 'faculty')),
  name        text not null,
  roll_no     text,
  department  text,
  year        text,
  phone       text,
  avatar      text,
  created_at  timestamptz not null default now()
);

-- 2. CATEGORIES
create table public.categories (
  id          text primary key,
  label       text not null,
  icon        text not null default '📦',
  sort_order  int not null default 0
);

insert into public.categories (id, label, icon, sort_order) values
  ('Paper',       'Paper',          '📄', 1),
  ('Pens',        'Pens & Markers', '🖊️', 2),
  ('Notebooks',   'Notebooks',      '📓', 3),
  ('Files',       'Files & Clips',  '📁', 4),
  ('Binding',     'Binding',        '📌', 5),
  ('Geometry',    'Geometry',       '📐', 6),
  ('Accessories', 'Accessories',    '🔢', 7);

-- 3. PRODUCTS
create table public.products (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  price       numeric(10,2) not null default 0,
  stock       int not null default 0,
  icon        text not null default '📦',
  bg_color    text not null default '#F0F7FF',
  category_id text not null references public.categories(id),
  description text,
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

-- 4. ORDERS
create table public.orders (
  id             uuid primary key default gen_random_uuid(),
  order_number   text unique not null,
  customer_id    uuid not null references public.profiles(id),
  status         text not null default 'pending'
                   check (status in ('pending','in_progress','ready','completed','rejected')),
  payment_method text not null default 'cash'
                   check (payment_method in ('upi','cash')),
  total_amount   numeric(10,2) not null default 0,
  note           text,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- 5. ORDER ITEMS
create table public.order_items (
  id           uuid primary key default gen_random_uuid(),
  order_id     uuid not null references public.orders(id) on delete cascade,
  product_id   uuid references public.products(id),
  quantity     int not null default 1,
  unit_price   numeric(10,2) not null default 0,
  line_total   numeric(10,2) not null default 0,
  item_type    text not null check (item_type in ('product', 'print')),
  print_config jsonb
);

-- 6. PRINT RATES
create table public.print_rates (
  id              uuid primary key default gen_random_uuid(),
  label           text not null,
  rate_key        text unique not null,
  price_per_page  numeric(10,2) not null default 0,
  updated_at      timestamptz not null default now()
);

insert into public.print_rates (label, rate_key, price_per_page) values
  ('B&W A4 · Single-sided',      'bw_single_a4',      2),
  ('B&W A4 · Double-sided',      'bw_double_a4',      3),
  ('Colour A4 · Single-sided',   'colour_single_a4',  8),
  ('Colour A4 · Double-sided',   'colour_double_a4',  12),
  ('B&W A3 · Single-sided',      'bw_single_a3',      4),
  ('B&W A3 · Double-sided',      'bw_double_a3',      6),
  ('Colour A3 · Single-sided',   'colour_single_a3',  15),
  ('Colour A3 · Double-sided',   'colour_double_a3',  22);

-- 7. EXTRA RATES
create table public.extra_rates (
  id          uuid primary key default gen_random_uuid(),
  label       text not null,
  rate_key    text unique not null,
  price       numeric(10,2) not null default 0,
  updated_at  timestamptz not null default now()
);

insert into public.extra_rates (label, rate_key, price) values
  ('Binding',              'binding',    15),
  ('Lamination (per copy)','lamination', 8),
  ('Spiral',               'spiral',     25);

-- 8. ADMIN USERS
create table public.admin_users (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  pin_hash    text not null,
  avatar      text default 'AD',
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

-- ============================================================
-- ROW-LEVEL SECURITY
-- ============================================================

alter table public.profiles      enable row level security;
alter table public.categories    enable row level security;
alter table public.products      enable row level security;
alter table public.orders        enable row level security;
alter table public.order_items   enable row level security;
alter table public.print_rates   enable row level security;
alter table public.extra_rates   enable row level security;
alter table public.admin_users   enable row level security;

-- Profiles
create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile"
  on public.profiles for insert with check (auth.uid() = id);

-- Categories: public read
create policy "Anyone can view categories"
  on public.categories for select using (true);

-- Products: public read for active items
create policy "Anyone can view active products"
  on public.products for select using (active = true);

-- Orders: own orders only
create policy "Users view own orders"
  on public.orders for select using (auth.uid() = customer_id);
create policy "Users can insert own orders"
  on public.orders for insert with check (auth.uid() = customer_id);

-- Order items: via order ownership
create policy "Users view own order items"
  on public.order_items for select
  using (order_id in (select id from public.orders where customer_id = auth.uid()));

-- Print/Extra rates: public read
create policy "Anyone can view print rates"
  on public.print_rates for select using (true);
create policy "Anyone can view extra rates"
  on public.extra_rates for select using (true);

-- ============================================================
-- INDEXES
-- ============================================================

create index idx_products_category  on public.products(category_id);
create index idx_products_active    on public.products(active);
create index idx_orders_customer    on public.orders(customer_id);
create index idx_orders_status      on public.orders(status);
create index idx_order_items_order  on public.order_items(order_id);

-- ============================================================
-- TRIGGERS
-- ============================================================

create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger orders_updated_at
  before update on public.orders
  for each row execute function public.handle_updated_at();

create trigger print_rates_updated_at
  before update on public.print_rates
  for each row execute function public.handle_updated_at();

create trigger extra_rates_updated_at
  before update on public.extra_rates
  for each row execute function public.handle_updated_at();

-- ============================================================
-- ORDER NUMBER SEQUENCE
-- ============================================================

create sequence public.order_number_seq start with 2042;

create or replace function public.generate_order_number()
returns trigger as $$
begin
  new.order_number = 'XR-' || nextval('public.order_number_seq');
  return new;
end;
$$ language plpgsql;

create trigger set_order_number
  before insert on public.orders
  for each row execute function public.generate_order_number();

-- ============================================================
-- SEED: Default products from prototype
-- ============================================================

insert into public.products (name, price, stock, icon, bg_color, category_id) values
  ('A4 Paper (500 sheets)',      180, 24,  '📄', '#F0F7FF', 'Paper'),
  ('A3 Paper (250 sheets)',      220, 10,  '📋', '#F0F7FF', 'Paper'),
  ('Photo Paper Glossy (20 sh)', 120, 18,  '🖼️', '#F0F7FF', 'Paper'),
  ('Coloured Paper Pack (100)',  60,  30,  '🌈', '#F0F7FF', 'Paper'),
  ('Tracing Paper (A4, 50 sh)',  55,  20,  '🔲', '#F0F7FF', 'Paper'),
  ('Cardstock A4 (20 sheets)',   90,  15,  '🗂️', '#F0F7FF', 'Paper'),
  ('Ball Pen — Blue',            10,  150, '🖊️', '#FFF8F0', 'Pens'),
  ('Ball Pen — Black',           10,  140, '🖊️', '#FFF8F0', 'Pens'),
  ('Gel Pen Set (6 colours)',    75,  50,  '🖋️', '#FFF8F0', 'Pens'),
  ('Permanent Marker (Black)',   30,  60,  '✒️', '#FFF8F0', 'Pens'),
  ('Whiteboard Marker Set',      110, 25,  '🖍️', '#FFF8F0', 'Pens'),
  ('Pencil HB (Box of 10)',      40,  80,  '✏️', '#FFF8F0', 'Pens'),
  ('Highlighter Set (4 pc)',     85,  30,  '🌟', '#FFF8F0', 'Pens'),
  ('Correction Pen (White)',     25,  45,  '🔑', '#FFF8F0', 'Pens'),
  ('Spiral Notebook (A4)',       65,  45,  '📓', '#F5F0FF', 'Notebooks'),
  ('Ruled Notebook (200 pages)', 55,  60,  '📔', '#F5F0FF', 'Notebooks'),
  ('Graph Notebook (A4)',        60,  35,  '📊', '#F5F0FF', 'Notebooks'),
  ('Sticky Notes Pack (5×5)',    35,  60,  '📒', '#F5F0FF', 'Notebooks'),
  ('Legal Pad (Yellow, A4)',     45,  40,  '🗒️', '#F5F0FF', 'Notebooks'),
  ('Lab Record Book',            70,  28,  '🧪', '#F5F0FF', 'Notebooks'),
  ('Drawing Sketchbook (A4)',    90,  20,  '🎨', '#F5F0FF', 'Notebooks'),
  ('Clear File Folder (A4)',     25,  90,  '📁', '#F0FFF5', 'Files'),
  ('Index Dividers (10-tab)',    40,  50,  '🗂️', '#F0FFF5', 'Files'),
  ('Plastic Document Sleeve',    15,  120, '🗃️', '#F0FFF5', 'Files'),
  ('Box File — Arch Lever',      85,  20,  '📦', '#F0FFF5', 'Files'),
  ('Binder Clips (Large, 12pc)', 30,  70,  '🔗', '#F0FFF5', 'Files'),
  ('Paper Clips Box (100 pc)',   20,  100, '📎', '#F0FFF5', 'Files'),
  ('Rubber Bands Pack',          15,  80,  '🔄', '#F0FFF5', 'Files'),
  ('Stapler + 1000 Pins',        120, 15,  '📌', '#FFF0F5', 'Binding'),
  ('Stapler Pins Refill (1000)', 20,  50,  '📍', '#FFF0F5', 'Binding'),
  ('Comb Binding Rings (10 pc)', 35,  30,  '🔩', '#FFF0F5', 'Binding'),
  ('Lamination Pouch A4 (10 pc)',80,  25,  '✨', '#FFF0F5', 'Binding'),
  ('Spiral Coil A4 (5 pc)',      60,  20,  '🌀', '#FFF0F5', 'Binding'),
  ('Double-sided Tape',          30,  40,  '🎁', '#FFF0F5', 'Binding'),
  ('Geometry Box (Full Set)',    140, 22,  '📐', '#FFFFF0', 'Geometry'),
  ('30cm Scale / Ruler',         15,  100, '📏', '#FFFFF0', 'Geometry'),
  ('Protractor (180°)',          20,  60,  '🔭', '#FFFFF0', 'Geometry'),
  ('Set Squares Pair',           30,  45,  '📐', '#FFFFF0', 'Geometry'),
  ('Compass (Metal)',            55,  30,  '🧭', '#FFFFF0', 'Geometry'),
  ('Eraser (Big White)',         10,  120, '🧹', '#FFFFF0', 'Geometry'),
  ('Pencil Sharpener',           12,  90,  '✂️', '#FFFFF0', 'Geometry'),
  ('Scientific Calculator',      350, 8,   '🔢', '#F0F8FF', 'Accessories'),
  ('USB Flash Drive (16GB)',     299, 12,  '💾', '#F0F8FF', 'Accessories'),
  ('Scissors (Student)',         45,  35,  '✂️', '#F0F8FF', 'Accessories'),
  ('Tape Dispenser + Roll',      60,  25,  '🎀', '#F0F8FF', 'Accessories'),
  ('Glue Stick (Large)',         25,  55,  '🔧', '#F0F8FF', 'Accessories'),
  ('White Adhesive Labels',      30,  45,  '🏷️', '#F0F8FF', 'Accessories'),
  ('Pen Stand (Desk Organiser)', 95,  18,  '🖊️', '#F0F8FF', 'Accessories');
