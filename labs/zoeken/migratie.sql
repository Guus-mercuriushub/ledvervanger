-- Migratie zoekvragen_en_event_zoek (taak 116). Eerst uitvoeren, dan pas de branch naar main.
alter table public.events drop constraint event_bekend, add constraint event_bekend check (event = any (array['pageview','wijzer_type','wijzer_optie','wijzer_uitkomst','wijzer_opnieuw','shop_klik','uitgaand','cta_klik','reken','scroll','tijd_op_pagina','fitting_bekeken','kennisbank_zoek','zoek']::text[]));

create table public.zoekvragen (
  id uuid primary key default gen_random_uuid(),
  datum date not null default (now() at time zone 'Europe/Amsterdam')::date,
  vraag text not null,
  soort text not null,
  constraint vraag_kort check (char_length(vraag) between 2 and 80),
  constraint vraag_zonder_gegevens check (
    vraag !~ '@'
    and vraag !~* '(https?:|www\.|[a-z0-9-]\.(nl|be|com|net|org|eu|de|info|io)([^a-z]|$))'
    and vraag !~ '([0-9][\s.,/()+-]*){7,}'),
  constraint soort_bekend check (soort in ('situatie','lamp','keuze','plek','vraag','gids','buiten','welke','niets'))
);
comment on table public.zoekvragen is 'Zoekvragen van bezoekers: alleen tekst, datum en soort antwoord. Bewust zonder sessie, pad, apparaat en tijdstip. Hoogstens 90 dagen (private.zoekvragen_opruimen). Nooit koppelen aan events.';
create index zoekvragen_datum on public.zoekvragen (datum);
alter table public.zoekvragen enable row level security;
revoke all on public.zoekvragen from anon, authenticated;
grant insert (vraag, soort) on public.zoekvragen to anon;
create policy "site mag zoekvragen toevoegen" on public.zoekvragen for insert to anon
  with check (datum = (now() at time zone 'Europe/Amsterdam')::date);

create table private.zoekvragen_totaal (
  vraag text primary key,
  aantal integer not null
);
comment on table private.zoekvragen_totaal is 'Aantallen van verlopen zoekvragen die minstens 3 keer voorkwamen.';

create function private.zoekvragen_opruimen() returns trigger
language plpgsql security definer set search_path to '' as $f$
declare grens date := (now() at time zone 'Europe/Amsterdam')::date - 89;
begin
  if exists (select 1 from public.zoekvragen where datum <= grens) then
    insert into private.zoekvragen_totaal as t (vraag, aantal)
      select z.vraag, count(*) filter (where z.datum <= grens)
      from public.zoekvragen z
      group by z.vraag
      having count(*) filter (where z.datum <= grens) > 0
        and (count(*) >= 3 or exists (select 1 from private.zoekvragen_totaal o where o.vraag = z.vraag))
    on conflict (vraag) do update set aantal = t.aantal + excluded.aantal;
    delete from public.zoekvragen where datum <= grens;
  end if;
  return null;
end $f$;
revoke all on function private.zoekvragen_opruimen() from public;

create trigger zoekvragen_opruimen after insert on public.zoekvragen
  for each statement execute function private.zoekvragen_opruimen();
-- ook zonder nieuwe zoekvragen: elke sessie van de teams schrijft een rij in agent_runs
create trigger zoekvragen_opruimen after insert on public.agent_runs
  for each statement execute function private.zoekvragen_opruimen();

create view rapport.zoekvragen_meest as
  select vraag, count(*) as keer, max(datum) as laatst, mode() within group (order by soort) as soort
  from public.zoekvragen where datum > (now() at time zone 'Europe/Amsterdam')::date - 90
  group by vraag order by count(*) desc, max(datum) desc;
create view rapport.zoekvragen_zonder_antwoord as
  select vraag, soort, count(*) as keer, max(datum) as laatst
  from public.zoekvragen where soort in ('niets','welke','buiten') and datum > (now() at time zone 'Europe/Amsterdam')::date - 90
  group by vraag, soort order by count(*) desc, max(datum) desc;
