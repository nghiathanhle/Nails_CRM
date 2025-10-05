-- profiles
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  phone text,
  avatar_url text,
  default_role text check (default_role in ('owner','manager','technician','customer')),
  created_at timestamptz default now()
);

-- salons
create table salons (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  owner_id uuid references auth.users,
  stripe_customer_id text,
  stripe_subscription_id text,
  plan text default 'starter',
  seat_limit int default 5,
  created_at timestamptz default now()
);

-- salon_members
create table salon_members (
  salon_id uuid references salons on delete cascade,
  user_id uuid references auth.users on delete cascade,
  role text not null check (role in ('owner','manager','technician')),
  primary key (salon_id, user_id)
);

-- customers
create table customers (
  id uuid primary key default gen_random_uuid(),
  salon_id uuid references salons on delete cascade,
  user_id uuid references auth.users,
  email text not null,
  full_name text,
  phone text,
  rewards_points int default 0,
  stripe_customer_id text,
  created_at timestamptz default now()
);

-- services
create table services (
  id uuid primary key default gen_random_uuid(),
  salon_id uuid references salons on delete cascade,
  name text not null,
  description text,
  duration_minutes int not null,
  price_cents int not null,
  active boolean default true
);

-- appointments
create table appointments (
  id uuid primary key default gen_random_uuid(),
  salon_id uuid references salons on delete cascade,
  customer_id uuid references customers,
  technician_id uuid references auth.users,
  service_id uuid references services,
  start_at timestamptz not null,
  end_at timestamptz not null,
  status text check (status in ('scheduled','checked_in','completed','no_show','canceled')) default 'scheduled',
  notes text
);

-- invoices
create table invoices (
  id uuid primary key default gen_random_uuid(),
  salon_id uuid references salons on delete cascade,
  customer_id uuid references customers,
  total_cents int not null,
  status text check (status in ('draft','open','paid','void','uncollectible')) default 'draft',
  stripe_invoice_id text,
  created_at timestamptz default now()
);

-- messages
create table messages (
  id uuid primary key default gen_random_uuid(),
  salon_id uuid references salons on delete cascade,
  sender_id uuid references auth.users,
  recipient_id uuid references auth.users,
  body text,
  attachment_url text,
  created_at timestamptz default now(),
  read boolean default false
);