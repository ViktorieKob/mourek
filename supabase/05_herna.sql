-- Herna s kamarády. Přidává se osmimístným kódem a druhá strana to musí potvrdit.
-- Kamarád vidí jen přezdívku, oblečení kočky a počty úrovní. Žádné zprávy se neposílají.
create table if not exists public.herna (
  hrac uuid primary key references public.hraci(id) on delete cascade,
  kod text not null unique check (kod ~ '^[1-9][0-9]{7}$'),
  chyb int not null default 0,               -- špatně opsané kódy, po deseti hodina pauza
  zamek timestamptz
);
create table if not exists public.pratele (
  id uuid primary key default gen_random_uuid(),
  kdo uuid not null references public.hraci(id) on delete cascade,   -- kdo o přátelství požádal
  komu uuid not null references public.hraci(id) on delete cascade,
  ano boolean not null default false,
  vytvoren timestamptz not null default now(),
  check (kdo <> komu)
);
create unique index if not exists pratele_dvojice on public.pratele (least(kdo, komu), greatest(kdo, komu));
create index if not exists pratele_kdo on public.pratele (kdo);
create index if not exists pratele_komu on public.pratele (komu);
alter table public.herna enable row level security;
alter table public.pratele enable row level security;
revoke all on public.herna, public.pratele from public, anon, authenticated;

-- Počet dohraných úrovní. Postup si ukládá hráč sám, poškozený nesmí nikomu rozbít hernu.
create or replace function public.m_urovni(p jsonb) returns int language plpgsql immutable set search_path = '' as $$
begin
  return least(250, (
    select count(*) from (
      select e.key from jsonb_each(case when jsonb_typeof(p -> 'lv') = 'object' then p -> 'lv' else '{}' end) e
        where e.key !~ '^12-' and jsonb_typeof(e.value) = 'object' and e.value -> 'done' in ('true'::jsonb, '1'::jsonb)
      union
      select e.key from jsonb_each(case when jsonb_typeof(p -> 'old') = 'object' then p -> 'old' else '{}' end) e
        where e.key !~ '^12-' and jsonb_typeof(e.value) = 'array' and e.value ->> 0 ~ '^[0-9]{1,4}$' and (e.value ->> 0)::int % 2 = 1
    ) x));
exception when others then return 0;
end $$;
create or replace function public.m_obleceni(p jsonb) returns jsonb language plpgsql immutable set search_path = '' as $$
begin
  return coalesce((select jsonb_object_agg(q.key, q.value) from (
    select e.key, e.value from jsonb_each(case when jsonb_typeof(p -> 'wear') = 'object' then p -> 'wear' else '{}' end) e
      where e.key ~ '^[a-z]{1,12}$' and jsonb_typeof(e.value) = 'string' and e.value #>> '{}' ~ '^[A-Za-z0-9_]{1,24}$' order by e.key limit 20) q), '{}');
exception when others then return '{}';
end $$;

create or replace function public.m_hkod(h uuid) returns text language plpgsql security definer set search_path = '' as $$
declare b bytea; k text;
begin
  for i in 1..20 loop
    b := extensions.gen_random_bytes(8);
    k := (1 + get_byte(b, 0) % 9)::text;
    for j in 1..7 loop k := k || (get_byte(b, j) % 10)::text; end loop;
    begin
      insert into public.herna (hrac, kod) values (h, k) on conflict (hrac) do update set kod = excluded.kod;
      return k;
    exception when unique_violation then null;
    end;
  end loop;
  raise exception 'kod';
end $$;

create or replace function public.herna(p_token text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare h uuid := public.m_hrac(p_token); k text;
begin
  if h is null then return '{"chyba":"RELACE"}'; end if;
  select kod into k from public.herna where hrac = h;
  if k is null then k := public.m_hkod(h); end if;
  return jsonb_build_object('kod', k,
    'pratele', (select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'jmeno', u.jmeno, 'mourek', public.m_urovni(u.postup), 'psi', public.m_urovni(u.psi), 'wear', public.m_obleceni(u.postup)) order by p.vytvoren), '[]')
      from public.pratele p join public.hraci u on u.id = case when p.kdo = h then p.komu else p.kdo end where p.ano and h in (p.kdo, p.komu)),
    'zadosti', (select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'jmeno', u.jmeno) order by p.vytvoren), '[]')
      from public.pratele p join public.hraci u on u.id = p.kdo where p.komu = h and not p.ano),
    'ceka', (select count(*) from public.pratele p where p.kdo = h and not p.ano));
end $$;

create or replace function public.herna_pridat(p_token text, p_kod text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare h uuid := public.m_hrac(p_token); m public.herna; c uuid; r public.pratele;
begin
  if h is null then return '{"chyba":"RELACE"}'; end if;
  if not exists (select 1 from public.herna where hrac = h) then perform public.m_hkod(h); end if;
  select * into m from public.herna where hrac = h for update;
  if m.zamek > now() then return '{"chyba":"HPOKUSY"}'; end if;
  select hrac into c from public.herna where kod = regexp_replace(coalesce(p_kod, ''), '[^0-9]', '', 'g');
  if c is null then
    update public.herna set chyb = case when chyb >= 9 then 0 else chyb + 1 end, zamek = case when chyb >= 9 then now() + interval '1 hour' end where hrac = h;
    return '{"chyba":"HKOD"}';
  end if;
  if c = h then return '{"chyba":"HSAM"}'; end if;
  select * into r from public.pratele where least(kdo, komu) = least(h, c) and greatest(kdo, komu) = greatest(h, c) for update;
  if r.ano then return '{"chyba":"HUZ"}'; end if;
  if r.kdo = h then return '{"ok":"ceka"}'; end if;
  if (select count(*) from public.pratele where h in (kdo, komu) and (ano or kdo = h)) >= 27 then return '{"chyba":"HPLNO"}'; end if;
  if (select count(*) from public.pratele where c in (kdo, komu)) >= 60 then return '{"chyba":"HPLNO2"}'; end if;
  update public.herna set chyb = 0, zamek = null where hrac = h;
  -- když už ten druhý požádal dřív, oba si dali kód a potvrzení není potřeba
  if r.id is not null then update public.pratele set ano = true where id = r.id; return '{"ok":"ano"}'; end if;
  insert into public.pratele (kdo, komu) values (h, c) on conflict do nothing;
  return '{"ok":"ceka"}';
end $$;

create or replace function public.herna_odpoved(p_token text, p_id uuid, p_ano boolean) returns jsonb language plpgsql security definer set search_path = '' as $$
declare h uuid := public.m_hrac(p_token);
begin
  if h is null then return '{"chyba":"RELACE"}'; end if;
  if p_ano then
    if (select count(*) from public.pratele where h in (kdo, komu) and (ano or kdo = h)) >= 27 then return '{"chyba":"HPLNO"}'; end if;
    update public.pratele set ano = true where id = p_id and komu = h;
  else
    delete from public.pratele where id = p_id and komu = h and not ano;
  end if;
  return '{"ok":true}';
end $$;

create or replace function public.herna_zrus(p_token text, p_id uuid) returns jsonb language plpgsql security definer set search_path = '' as $$
declare h uuid := public.m_hrac(p_token);
begin
  if h is null then return '{"chyba":"RELACE"}'; end if;
  delete from public.pratele where id = p_id and h in (kdo, komu);
  return '{"ok":true}';
end $$;

create or replace function public.herna_novykod(p_token text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare h uuid := public.m_hrac(p_token);
begin
  if h is null then return '{"chyba":"RELACE"}'; end if;
  return jsonb_build_object('kod', public.m_hkod(h));
end $$;

revoke all on function public.m_urovni(jsonb), public.m_obleceni(jsonb), public.m_hkod(uuid), public.herna(text), public.herna_pridat(text, text), public.herna_odpoved(text, uuid, boolean), public.herna_zrus(text, uuid), public.herna_novykod(text) from public, anon, authenticated, service_role;
grant execute on function public.herna(text), public.herna_pridat(text, text), public.herna_odpoved(text, uuid, boolean), public.herna_zrus(text, uuid), public.herna_novykod(text) to anon;


-- JEDNORÁZOVĚ 26. 12. 2026: hráči, kteří už tehdy měli účet, se propojili rovnou. Podruhé nespouštět!
-- insert into public.pratele (kdo, komu, ano)
--   select a.id, b.id, true from public.hraci a join public.hraci b on a.id < b.id on conflict do nothing;
