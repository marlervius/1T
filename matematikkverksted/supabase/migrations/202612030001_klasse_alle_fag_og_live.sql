-- Utvidelse av valgfri skoleadministrert klassesynk til alle VGS-fag + Live klasseromsøkt.
-- Fullt bakoverkompatibel med 202611190001_klasse_1t.sql (verksted_1t_* forblir urørt).
begin;

-- 1. Tverrfaglig fremdriftstabell for alle 9 fag (1T, 1P, 2P, 1P-Y HO, 1P-Y Elektro, Statistikk, Økonomi, R1, R2)
create table verksted_1t.fag_fremdrift (
  elev uuid not null references verksted_1t.elever(id) on delete cascade,
  fag text not null check (fag in ('1T','1P','2P','1P-Y HO','1P-Y Elektro','Statistikk','Økonomi','R1','R2')),
  revisjon integer not null default 0,
  oppsummering jsonb not null default '[]'::jsonb,
  sist_synket timestamptz not null default now(),
  primary key (elev, fag)
);

-- 2. Live klasseromsøkter (ingen elevkontoer; romkode + kallenavn + valgfri pause og anonym tavledeling)
create table verksted_1t.live_okter (
  id uuid primary key default gen_random_uuid(),
  eier uuid not null references verksted_1t.laerere(bruker) on delete cascade,
  romkode text not null unique check (romkode ~ '^[A-HJ-NP-Z2-9]{6}$'),
  fag text not null check (fag in ('1T','1P','2P','1P-Y HO','1P-Y Elektro','Statistikk','Økonomi','R1','R2')),
  oppdrag_tittel text not null check (char_length(oppdrag_tittel) between 1 and 120),
  oppdrag_tekst text not null check (char_length(oppdrag_tekst) between 1 and 2000),
  pauset boolean not null default false,
  aktiv boolean not null default true,
  opprettet timestamptz not null default now()
);

create table verksted_1t.live_svar (
  id uuid primary key default gen_random_uuid(),
  okt uuid not null references verksted_1t.live_okter(id) on delete cascade,
  kallenavn text not null check (char_length(kallenavn) between 2 and 24),
  svar_tekst text not null check (char_length(svar_tekst) between 1 and 2000),
  steg_status text not null default 'underveis' check (steg_status in ('underveis','fast','ferdig')),
  pa_tavle boolean not null default false,
  oppdatert timestamptz not null default now(),
  unique (okt, kallenavn)
);

alter table verksted_1t.fag_fremdrift enable row level security;
alter table verksted_1t.live_okter enable row level security;
alter table verksted_1t.live_svar enable row level security;
revoke all on table verksted_1t.fag_fremdrift, verksted_1t.live_okter, verksted_1t.live_svar
  from public, anon, authenticated;

-- RPC: Synkroniser øvingsoppsummering for valgfritt fag med elevnøkkel
create function public.verksted_synk_fag(
  elevnokkel text,
  fag_kode text,
  forventet_revisjon integer,
  fremdrift jsonb
) returns integer language plpgsql security definer set search_path = '' as $$
declare
  elev_id uuid;
  rad jsonb;
  felt text;
  sett text[] := '{}';
  ny_revisjon integer;
begin
  if elevnokkel is null or elevnokkel !~ '^[a-f0-9]{64}$'
     or fag_kode not in ('1T','1P','2P','1P-Y HO','1P-Y Elektro','Statistikk','Økonomi','R1','R2')
     or forventet_revisjon is null or forventet_revisjon < 0
     or jsonb_typeof(fremdrift) is distinct from 'array'
     or jsonb_array_length(fremdrift) > 100
     or pg_column_size(fremdrift) > 24000 then
    raise exception using errcode = '22023';
  end if;

  select id into elev_id from verksted_1t.elever
  where hemmelig_hash = sha256(convert_to(elevnokkel, 'UTF8'));
  if elev_id is null then
    raise exception using errcode = '42501';
  end if;

  for rad in select value from jsonb_array_elements(fremdrift) loop
    if jsonb_typeof(rad) <> 'object'
       or (select count(*) from jsonb_object_keys(rad)) <> 6
       or jsonb_typeof(rad -> 'id') is distinct from 'string'
       or rad ->> 'id' !~ '^[a-z0-9/_-]{2,40}$'
       or rad ->> 'id' = any(sett) then
      raise exception using errcode = '22023';
    end if;
    sett := array_append(sett, rad ->> 'id');
    foreach felt in array array['selvstendig','medStotte','nyeForsok','ulost','varianter'] loop
      if jsonb_typeof(rad -> felt) is distinct from 'number'
         or rad ->> felt !~ '^(0|[1-9][0-9]{0,5})$' then
        raise exception using errcode = '22023';
      end if;
    end loop;
  end loop;

  if forventet_revisjon = 0 then
    insert into verksted_1t.fag_fremdrift(elev, fag, revisjon, oppsummering, sist_synket)
    values (elev_id, fag_kode, 1, fremdrift, statement_timestamp())
    on conflict (elev, fag) do nothing
    returning revisjon into ny_revisjon;
  else
    update verksted_1t.fag_fremdrift
    set oppsummering = fremdrift, revisjon = revisjon + 1, sist_synket = statement_timestamp()
    where elev = elev_id and fag = fag_kode and revisjon = forventet_revisjon
    returning revisjon into ny_revisjon;
  end if;

  if ny_revisjon is null then
    raise exception using errcode = '40001';
  end if;
  return ny_revisjon;
end;
$$;

-- RPC: Lærer oppretter Live klasseromsøkt
create function public.verksted_live_opprett(
  ny_romkode text,
  fag_kode text,
  tittel text,
  tekst text
) returns uuid language plpgsql security definer set search_path = '' as $$
declare
  ny_id uuid;
begin
  if not exists (select 1 from verksted_1t.laerere where bruker = auth.uid()) then
    raise exception using errcode = '42501';
  end if;
  insert into verksted_1t.live_okter(eier, romkode, fag, oppdrag_tittel, oppdrag_tekst)
  values (auth.uid(), upper(btrim(ny_romkode)), fag_kode, btrim(tittel), btrim(tekst))
  returning id into ny_id;
  return ny_id;
end;
$$;

-- RPC: Lærer pauser/gjenopptar økt eller velger anonyme svar til tavlevisning
create function public.verksted_live_oppdater(
  okt_id uuid,
  ny_pauset boolean,
  ny_aktiv boolean,
  tavle_svar_ider uuid[] default null
) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  update verksted_1t.live_okter
  set pauset = coalesce(ny_pauset, pauset),
      aktiv = coalesce(ny_aktiv, aktiv)
  where id = okt_id and eier = auth.uid();
  if not found then
    return false;
  end if;
  if tavle_svar_ider is not null then
    update verksted_1t.live_svar
    set pa_tavle = (id = any(tavle_svar_ider))
    where okt = okt_id;
  end if;
  return true;
end;
$$;

-- RPC: Elev sender inn svar med romkode + kallenavn (avvises hvis pauset eller avsluttet)
create function public.verksted_live_send_svar(
  kode text,
  elev_kallenavn text,
  svar text,
  status text default 'underveis'
) returns boolean language plpgsql security definer set search_path = '' as $$
declare
  okt_rad verksted_1t.live_okter%rowtype;
begin
  select * into okt_rad from verksted_1t.live_okter
  where romkode = upper(btrim(kode)) and aktiv = true;
  if not found then
    raise exception using errcode = '22023';
  end if;
  if okt_rad.pauset then
    return false;
  end if;
  insert into verksted_1t.live_svar(okt, kallenavn, svar_tekst, steg_status, oppdatert)
  values (okt_rad.id, btrim(elev_kallenavn), btrim(svar), status, statement_timestamp())
  on conflict (okt, kallenavn) do update
    set svar_tekst = excluded.svar_tekst,
        steg_status = excluded.steg_status,
        oppdatert = statement_timestamp();
  return true;
end;
$$;

-- RPC: Hent anonymisert tavlevisning for romkoden (aldri kallenavn!)
create function public.verksted_live_tavle(kode text) returns jsonb
language sql security definer set search_path = '' as $$
  select jsonb_build_object(
    'tittel', o.oppdrag_tittel,
    'tekst', o.oppdrag_tekst,
    'fag', o.fag,
    'pauset', o.pauset,
    'utvalgte', coalesce((
      select jsonb_agg(jsonb_build_object('nr', radnr, 'svar', svar_tekst) order by radnr)
      from (
        select row_number() over (order by oppdatert) as radnr, svar_tekst
        from verksted_1t.live_svar where okt = o.id and pa_tavle = true
      ) t
    ), '[]'::jsonb)
  )
  from verksted_1t.live_okter o
  where o.romkode = upper(btrim(kode)) and o.aktiv = true
$$;

revoke all on function
  public.verksted_synk_fag(text, text, integer, jsonb),
  public.verksted_live_opprett(text, text, text, text),
  public.verksted_live_oppdater(uuid, boolean, boolean, uuid[]),
  public.verksted_live_send_svar(text, text, text, text),
  public.verksted_live_tavle(text)
  from public;

grant execute on function
  public.verksted_live_opprett(text, text, text, text),
  public.verksted_live_oppdater(uuid, boolean, boolean, uuid[])
  to authenticated;

grant execute on function
  public.verksted_synk_fag(text, text, integer, jsonb),
  public.verksted_live_send_svar(text, text, text, text),
  public.verksted_live_tavle(text)
  to anon, authenticated;

commit;
