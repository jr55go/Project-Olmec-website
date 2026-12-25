create table if not exists inquiries (
  id bigserial primary key,
  name text not null,
  organization text,
  email text not null,
  interest text not null,
  message text not null,
  ip_hash text,
  created_at timestamptz not null default now()
);

create index if not exists inquiries_created_at_idx on inquiries (created_at desc);
create index if not exists inquiries_ip_hash_created_at_idx on inquiries (ip_hash, created_at desc);
