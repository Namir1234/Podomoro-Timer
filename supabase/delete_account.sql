-- Konto loeschen aus der App heraus (Fokus, Konto-Dialog -> "Konto loeschen").
-- Einmal im Supabase-Dashboard unter "SQL Editor" ausfuehren (nach schema.sql).
-- Die App ruft die Funktion per RPC auf: client.rpc("delete_account").
-- Sie loescht nur das Konto der angemeldeten Person (auth.uid()) samt ihren
-- Zeilen in user_data. Fremde Konten sind nicht erreichbar.

create or replace function public.delete_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not signed in' using errcode = '28000';
  end if;
  -- user_data haengt mit on delete cascade an auth.users; explizit loeschen schadet nicht
  -- und funktioniert auch, falls die Fremdschluessel-Beziehung einmal fehlt.
  delete from public.user_data where user_id = uid;
  delete from auth.users where id = uid;
end;
$$;

-- Nur angemeldete Personen duerfen die Funktion aufrufen.
revoke all on function public.delete_account() from public, anon;
grant execute on function public.delete_account() to authenticated;
