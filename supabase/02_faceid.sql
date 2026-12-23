-- Přihlášení přes Face ID nebo otisk (passkey) a záchranný kód. Spouští se po ucty.sql.
alter table public.hraci alter column heslo drop not null;
alter table public.hraci add column if not exists kod text;   -- jen otisk záchranného kódu
create table if not exists public.klice (
  klic text primary key,                     -- označení klíče v telefonu hráče
  hrac uuid not null references public.hraci(id) on delete cascade,
  verejny text not null,                     -- veřejná část klíče, tajná zůstává v telefonu
  pocitadlo bigint not null default 0,
  vytvoren timestamptz not null default now()
);
create index if not exists klice_hrac on public.klice(hrac);
create table if not exists public.vyzvy (
  vyzva text primary key,
  typ text not null check (typ in ('novy', 'pridat', 'prihl')),
  hrac uuid,
  jmeno text,
  vyprsi timestamptz not null
);
alter table public.klice enable row level security;
alter table public.vyzvy enable row level security;
revoke all on public.klice, public.vyzvy from public, anon, authenticated, service_role;

create or replace function public.m_jmeno(p text) returns text language sql immutable set search_path = '' as $$
  select case when char_length(j) between 3 and 20 and j ~ '^[[:alnum:]áčďéěíňóřšťúůýžÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ _.-]+$' then j end
  from (select regexp_replace(btrim(coalesce(p, '')), '\s+', ' ', 'g') j) x
$$;
create or replace function public.m_kotisk(p text) returns text language sql immutable set search_path = '' as $$
  select encode(extensions.digest(regexp_replace(upper(coalesce(p, '')), '[^A-Z0-9]', '', 'g'), 'sha256'), 'hex')
$$;
-- Nový záchranný kód: 12 znaků bez snadno zaměnitelných I, O, 0 a 1. Starý tím přestane platit.
create or replace function public.m_kod(h uuid) returns text language plpgsql security definer set search_path = '' as $$
declare b bytea := extensions.gen_random_bytes(12); k text := '';
begin
  for i in 0..11 loop
    k := k || substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', (get_byte(b, i) & 31) + 1, 1) || case when i in (3, 7) then '-' else '' end;
  end loop;
  update public.hraci set kod = public.m_kotisk(k) where id = h;
  return k;
end $$;
create or replace function public.m_plno() returns boolean language sql stable security definer set search_path = '' as $$
  select count(*) >= 200 from public.hraci where vytvoren > now() - interval '1 hour'
$$;

create or replace function public.registrace(p_jmeno text, p_heslo text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare j text := public.m_jmeno(p_jmeno); h uuid;
begin
  if j is null then return '{"chyba":"JMENO"}'; end if;
  if char_length(coalesce(p_heslo, '')) < 8 or octet_length(p_heslo) > 72 then return '{"chyba":"HESLO"}'; end if;
  if public.m_plno() then return '{"chyba":"MOC"}'; end if;
  insert into public.hraci (jmeno, klic, heslo) values (j, lower(j), extensions.crypt(p_heslo, extensions.gen_salt('bf', 10))) on conflict (klic) do nothing returning id into h;
  if h is null then return '{"chyba":"OBSAZENO"}'; end if;
  return jsonb_build_object('token', public.m_token(h), 'id', h, 'jmeno', j, 'kod', public.m_kod(h));
end $$;

create or replace function public.prihlaseni(p_jmeno text, p_heslo text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare r public.hraci;
begin
  select * into r from public.hraci where klic = lower(regexp_replace(btrim(coalesce(p_jmeno, '')), '\s+', ' ', 'g')) for update;
  if r.id is null then return '{"chyba":"NESEDI"}'; end if;
  if r.zamek > now() then return '{"chyba":"POKUSY"}'; end if;
  -- účet jen s Face ID heslo nemá, heslem se do něj nesmí dostat nikdo
  if r.heslo is null or octet_length(coalesce(p_heslo, '')) > 72 or extensions.crypt(coalesce(p_heslo, ''), r.heslo) is distinct from r.heslo then
    update public.hraci set chyb = case when chyb >= 9 then 0 else chyb + 1 end, zamek = case when chyb >= 9 then now() + interval '15 minutes' end where id = r.id;
    return '{"chyba":"NESEDI"}';
  end if;
  update public.hraci set chyb = 0, zamek = null, naposled = now() where id = r.id;
  return jsonb_build_object('token', public.m_token(r.id), 'id', r.id, 'jmeno', r.jmeno);
end $$;

-- Zapomenuté heslo: přezdívka, záchranný kód a nové heslo. Všechna zařízení se odhlásí a vznikne nový kód.
create or replace function public.obnova(p_jmeno text, p_kod text, p_heslo text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare r public.hraci;
begin
  if char_length(coalesce(p_heslo, '')) < 8 or octet_length(p_heslo) > 72 then return '{"chyba":"HESLO"}'; end if;
  select * into r from public.hraci where klic = lower(regexp_replace(btrim(coalesce(p_jmeno, '')), '\s+', ' ', 'g')) for update;
  if r.id is null then return '{"chyba":"KOD"}'; end if;
  if r.zamek > now() then return '{"chyba":"POKUSY"}'; end if;
  if r.kod is null or r.kod is distinct from public.m_kotisk(p_kod) then
    update public.hraci set chyb = case when chyb >= 9 then 0 else chyb + 1 end, zamek = case when chyb >= 9 then now() + interval '15 minutes' end where id = r.id;
    return '{"chyba":"KOD"}';
  end if;
  delete from public.relace where hrac = r.id;
  update public.hraci set heslo = extensions.crypt(p_heslo, extensions.gen_salt('bf', 10)), chyb = 0, zamek = null, naposled = now() where id = r.id;
  return jsonb_build_object('token', public.m_token(r.id), 'id', r.id, 'jmeno', r.jmeno, 'kod', public.m_kod(r.id));
end $$;

create or replace function public.novy_kod(p_token text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare h uuid := public.m_hrac(p_token);
begin
  if h is null then return '{"chyba":"RELACE"}'; end if;
  return jsonb_build_object('kod', public.m_kod(h));
end $$;

create or replace function public.nacti(p_token text) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare h uuid := public.m_hrac(p_token);
begin
  if h is null then return '{"chyba":"RELACE"}'; end if;
  return (select jsonb_build_object('postup', postup, 'verze', verze, 'heslo', heslo is not null, 'klicu', (select count(*) from public.klice k where k.hrac = h)) from public.hraci where id = h);
end $$;

-- Účet s heslem se maže heslem, účet jen s Face ID opsáním přezdívky.
create or replace function public.smaz_ucet(p_token text, p_heslo text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare h uuid := public.m_hrac(p_token);
begin
  if h is null then return '{"chyba":"RELACE"}'; end if;
  delete from public.hraci u where u.id = h and case when u.heslo is null then u.klic = lower(btrim(coalesce(p_heslo, ''))) else u.heslo = extensions.crypt(coalesce(p_heslo, ''), u.heslo) end;
  if not found then return '{"chyba":"NESEDI"}'; end if;
  return '{"ok":true}';
end $$;

-- Následující funkce volá jen serverová část (supabase/functions/klic), která ověřuje podpis z telefonu.
create or replace function public.k_start(p_vyzva text, p_typ text, p_jmeno text, p_token text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare h uuid; j text;
begin
  delete from public.vyzvy where vyprsi < now();
  if (select count(*) from public.vyzvy) >= 1000 then return '{"chyba":"MOC"}'; end if;
  if p_typ = 'novy' then
    j := public.m_jmeno(p_jmeno); h := gen_random_uuid();
    if j is null then return '{"chyba":"JMENO"}'; end if;
    if public.m_plno() then return '{"chyba":"MOC"}'; end if;
    if exists (select 1 from public.hraci where klic = lower(j)) then return '{"chyba":"OBSAZENO"}'; end if;
  elsif p_typ = 'pridat' then
    h := public.m_hrac(p_token);
    if h is null then return '{"chyba":"RELACE"}'; end if;
    if (select count(*) from public.klice where hrac = h) >= 10 then return '{"chyba":"KLICU"}'; end if;
    select jmeno into j from public.hraci where id = h;
  end if;
  insert into public.vyzvy values (p_vyzva, p_typ, h, j, now() + interval '5 minutes');
  return jsonb_build_object('hrac', h, 'jmeno', j, 'klice', (select coalesce(jsonb_agg(klic), '[]') from public.klice where hrac = h));
end $$;

create or replace function public.k_novy(p_vyzva text, p_klic text, p_verejny text, p_pocitadlo bigint) returns jsonb language plpgsql security definer set search_path = '' as $$
declare v public.vyzvy; h uuid;
begin
  delete from public.vyzvy where vyzva = p_vyzva and typ = 'novy' and vyprsi > now() returning * into v;
  if v.vyzva is null then return '{"chyba":"VYZVA"}'; end if;
  insert into public.hraci (id, jmeno, klic) values (v.hrac, v.jmeno, lower(v.jmeno)) on conflict (klic) do nothing returning id into h;
  if h is null then return '{"chyba":"OBSAZENO"}'; end if;
  insert into public.klice (klic, hrac, verejny, pocitadlo) values (p_klic, h, p_verejny, p_pocitadlo);
  return jsonb_build_object('token', public.m_token(h), 'id', h, 'jmeno', v.jmeno, 'kod', public.m_kod(h));
end $$;

create or replace function public.k_pridat(p_vyzva text, p_token text, p_klic text, p_verejny text, p_pocitadlo bigint) returns jsonb language plpgsql security definer set search_path = '' as $$
declare v public.vyzvy; h uuid := public.m_hrac(p_token);
begin
  delete from public.vyzvy where vyzva = p_vyzva and typ = 'pridat' and hrac = h and vyprsi > now() returning * into v;
  if v.vyzva is null then return '{"chyba":"VYZVA"}'; end if;
  insert into public.klice (klic, hrac, verejny, pocitadlo) values (p_klic, h, p_verejny, p_pocitadlo);
  return '{"ok":true}';
end $$;

create or replace function public.k_najdi(p_klic text) returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('verejny', verejny, 'pocitadlo', pocitadlo, 'hrac', hrac) from public.klice where klic = p_klic
$$;

create or replace function public.k_prihl(p_vyzva text, p_klic text, p_pocitadlo bigint) returns jsonb language plpgsql security definer set search_path = '' as $$
declare v public.vyzvy; r public.hraci;
begin
  delete from public.vyzvy where vyzva = p_vyzva and typ = 'prihl' and vyprsi > now() returning * into v;
  if v.vyzva is null then return '{"chyba":"VYZVA"}'; end if;
  update public.klice set pocitadlo = p_pocitadlo where klic = p_klic;
  update public.hraci u set naposled = now() from public.klice k where k.klic = p_klic and u.id = k.hrac returning u.* into r;
  if r.id is null then return '{"chyba":"KLIC"}'; end if;
  return jsonb_build_object('token', public.m_token(r.id), 'id', r.id, 'jmeno', r.jmeno);
end $$;

revoke all on all functions in schema public from public, anon, authenticated, service_role;
grant execute on function public.registrace(text, text), public.prihlaseni(text, text), public.obnova(text, text, text), public.novy_kod(text), public.nacti(text), public.uloz(text, jsonb, bigint), public.odhlaseni(text), public.smaz_ucet(text, text), public.ziju() to anon;
grant execute on function public.k_start(text, text, text, text), public.k_novy(text, text, text, bigint), public.k_pridat(text, text, text, text, bigint), public.k_najdi(text), public.k_prihl(text, text, bigint) to service_role;
