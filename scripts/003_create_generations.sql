-- Create generations table for chat history
create table if not exists public.generations (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  generated_code text,
  created_at timestamptz not null default now()
);

alter table public.generations enable row level security;

create policy "generations_select_own" on public.generations for select using (auth.uid() = user_id);
create policy "generations_insert_own" on public.generations for insert with check (auth.uid() = user_id);
create policy "generations_update_own" on public.generations for update using (auth.uid() = user_id);
create policy "generations_delete_own" on public.generations for delete using (auth.uid() = user_id);

-- Indexes for fast lookups
create index if not exists idx_generations_project_id on public.generations(project_id);
create index if not exists idx_generations_user_id on public.generations(user_id);
