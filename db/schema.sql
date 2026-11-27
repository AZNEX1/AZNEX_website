-- Contact form entries (PRD page 5). Run once per database: npm run db:setup
create table if not exists enquiries (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  form text not null check (form in ('interest', 'enquiry', 'home')),
  full_name text not null,
  email text not null,
  phone text,
  organisation text not null,
  country text,
  organisation_type text,
  practitioners text,
  call_language text,
  area_of_interest text,
  message text check (char_length(message) <= 1000),
  consent boolean not null check (consent),
  marketing_opt_in boolean not null default false,
  ip_hash text not null, -- salted hash, used only for the rate limit
  notified boolean not null default false,
  auto_replied boolean not null default false
);
create index if not exists enquiries_ip_recent on enquiries (ip_hash, created_at);
