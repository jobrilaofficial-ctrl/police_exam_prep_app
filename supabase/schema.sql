create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'user' check (role in ('user','admin')),
  referral_code text unique,
  referred_by uuid references public.profiles(id),
  plan text not null default 'free' check (plan in ('free','basic','premium')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id),
  plan text not null,
  amount numeric(12,2) not null,
  status text not null,
  started_at timestamptz default now(),
  ends_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id),
  provider text not null default 'paystack',
  reference text unique not null,
  amount numeric(12,2) not null,
  status text not null,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  subject text not null,
  difficulty text not null,
  question text not null,
  options jsonb not null,
  answer text not null,
  explanation text,
  created_at timestamptz default now()
);

create table if not exists public.exam_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id),
  score numeric(5,2),
  question_count int not null,
  weak_subjects text[],
  answers jsonb,
  created_at timestamptz default now()
);

create table if not exists public.interview_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id),
  score numeric(5,2),
  transcript jsonb,
  feedback text,
  created_at timestamptz default now()
);

create table if not exists public.referrals (
  id uuid primary key default gen_random_uuid(),
  referrer_id uuid not null references public.profiles(id),
  referee_id uuid not null references public.profiles(id),
  level int not null default 1,
  created_at timestamptz default now(),
  unique(referrer_id, referee_id)
);

create table if not exists public.commissions (
  id uuid primary key default gen_random_uuid(),
  payment_id uuid references public.payments(id),
  earner_id uuid references public.profiles(id),
  source_user_id uuid references public.profiles(id),
  level int not null,
  percentage numeric(5,2) not null,
  amount numeric(12,2) not null,
  status text not null default 'pending',
  created_at timestamptz default now()
);

create table if not exists public.wallet (
  user_id uuid primary key references public.profiles(id),
  available_balance numeric(12,2) not null default 0,
  pending_balance numeric(12,2) not null default 0,
  updated_at timestamptz default now()
);

create table if not exists public.withdrawals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id),
  amount numeric(12,2) not null,
  bank_details jsonb not null,
  status text not null default 'pending',
  admin_note text,
  created_at timestamptz default now()
);

create table if not exists public.admin_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references public.profiles(id),
  action text not null,
  payload jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists public.referral_configs (
  id int primary key default 1,
  max_depth int not null default 3,
  level_1_percent numeric(5,2) not null default 30,
  level_2_percent numeric(5,2) not null default 10,
  level_3_percent numeric(5,2) not null default 5,
  updated_at timestamptz default now(),
  check (id = 1)
);
insert into public.referral_configs (id) values (1) on conflict do nothing;

create table if not exists public.migration_logs (
  id bigserial primary key,
  name text unique not null,
  executed_at timestamptz default now()
);

create index if not exists idx_payments_user_id on public.payments(user_id);
create index if not exists idx_commissions_earner_id on public.commissions(earner_id);
create index if not exists idx_referrals_referrer_id on public.referrals(referrer_id);

alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.payments enable row level security;
alter table public.exam_attempts enable row level security;
alter table public.interview_sessions enable row level security;
alter table public.referrals enable row level security;
alter table public.commissions enable row level security;
alter table public.wallet enable row level security;
alter table public.withdrawals enable row level security;

create policy "Own profile" on public.profiles for select using (auth.uid() = id);
create policy "Own exams" on public.exam_attempts for all using (auth.uid() = user_id);
create policy "Own interviews" on public.interview_sessions for all using (auth.uid() = user_id);
create policy "Own wallet" on public.wallet for select using (auth.uid() = user_id);
create policy "Own commissions" on public.commissions for select using (auth.uid() = earner_id);
create policy "Own withdrawals" on public.withdrawals for all using (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles(id, full_name, referral_code)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''), substring(md5(random()::text), 1, 8))
  on conflict (id) do nothing;

  insert into public.wallet(user_id) values (new.id) on conflict do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.distribute_commission_for_payment(payment_reference text)
returns void language plpgsql security definer as $$
declare
  p record;
  cfg record;
  lvl int := 1;
  parent_id uuid;
  pct numeric;
  commission_amount numeric;
begin
  select * into p from public.payments where reference = payment_reference and status = 'success' limit 1;
  if p.id is null or p.user_id is null then
    return;
  end if;

  select * into cfg from public.referral_configs where id = 1;
  select referred_by into parent_id from public.profiles where id = p.user_id;

  while parent_id is not null and lvl <= cfg.max_depth loop
    pct := case lvl when 1 then cfg.level_1_percent when 2 then cfg.level_2_percent else cfg.level_3_percent end;
    commission_amount := round((p.amount * pct) / 100, 2);

    insert into public.commissions(payment_id, earner_id, source_user_id, level, percentage, amount, status)
    values (p.id, parent_id, p.user_id, lvl, pct, commission_amount, 'pending');

    update public.wallet set pending_balance = pending_balance + commission_amount, updated_at = now() where user_id = parent_id;
    select referred_by into parent_id from public.profiles where id = parent_id;
    lvl := lvl + 1;
  end loop;
end;
$$;
