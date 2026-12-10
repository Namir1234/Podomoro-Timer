-- Tabelle fuer Login + Cloud-Sync von Fokus.
-- Einmal im Supabase-Dashboard unter "SQL Editor" ausfuehren.
-- Pro Konto und localStorage-Key (pomo_settings, pomo_sessions, ...) eine Zeile.

create table if not exists user_data (
  user_id uuid references auth.users on delete cascade,
  key text,
  value jsonb,
  updated_at timestamptz default now(),
  primary key (user_id, key)
);

-- Row-Level-Security: Jede Person sieht und aendert nur ihre eigenen Zeilen.
alter table user_data enable row level security;

drop policy if exists "own rows" on user_data;
create policy "own rows" on user_data
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Live-Sync: Aenderungen sofort an die anderen angemeldeten Geraete melden
-- (Supabase Realtime). RLS gilt auch hier: jede Person hoert nur ihre eigenen Zeilen.
-- Einmal ausfuehren; meldet es "already member of publication", ist es schon aktiv.
alter publication supabase_realtime add table user_data;

-- Konto loeschen aus der App: Funktion delete_account() steht in delete_account.sql
-- (ebenfalls einmal im SQL Editor ausfuehren, sonst meldet die App beim Loeschen einen Fehler).
