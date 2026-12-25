create table if not exists content_meta (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

create table if not exists site_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

create table if not exists page_fields (
  field_key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

create table if not exists builds (
  slug text primary key,
  sort_order integer not null default 0,
  published boolean not null default true,
  featured boolean not null default false,
  document jsonb not null,
  updated_at timestamptz not null default now()
);

create index if not exists builds_sort_order_idx on builds (sort_order, slug);

create table if not exists research_entries (
  slug text primary key,
  sort_order integer not null default 0,
  published boolean not null default true,
  document jsonb not null,
  updated_at timestamptz not null default now()
);

create index if not exists research_entries_sort_order_idx on research_entries (sort_order, slug);

create table if not exists archive_entries (
  slug text primary key,
  sort_order integer not null default 0,
  published boolean not null default true,
  document jsonb not null,
  updated_at timestamptz not null default now()
);

create index if not exists archive_entries_sort_order_idx on archive_entries (sort_order, slug);

create table if not exists media_assets (
  id uuid primary key,
  filename text not null,
  content_type text not null,
  byte_size integer not null,
  bytes bytea not null,
  created_at timestamptz not null default now()
);

create index if not exists media_assets_created_at_idx on media_assets (created_at desc);
