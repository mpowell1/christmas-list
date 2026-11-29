-- "Got it" marks for the wishlist.
-- Paste this whole file into Supabase: SQL Editor → New query → Run.
--
-- Design: anyone with the site can see WHICH gifts are taken and claim a free
-- one. Only the browser that claimed a gift can undo it. Who claimed what is
-- never readable from the site.

create table if not exists public.claims (
  item_id    text primary key check (char_length(item_id) between 1 and 100),
  claimed_by text not null      check (char_length(claimed_by) between 8 and 100),
  created_at timestamptz not null default now()
);

alter table public.claims enable row level security;

-- Visitors can read only the item ids, never the claimer's id.
revoke all on public.claims from anon, authenticated;
grant select (item_id, created_at) on public.claims to anon;
grant insert (item_id, claimed_by) on public.claims to anon;

drop policy if exists "anyone can see what's taken" on public.claims;
create policy "anyone can see what's taken"
  on public.claims for select to anon using (true);

drop policy if exists "anyone can claim a free gift" on public.claims;
create policy "anyone can claim a free gift"
  on public.claims for insert to anon with check (true);

-- Undo: removes a claim only when the caller's id matches the one that made it.
create or replace function public.unclaim(p_item text, p_by text)
returns void
language sql
security definer
set search_path = public
as $$
  delete from public.claims where item_id = p_item and claimed_by = p_by;
$$;

revoke all on function public.unclaim(text, text) from public;
grant execute on function public.unclaim(text, text) to anon;
