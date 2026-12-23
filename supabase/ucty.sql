-- Účty hráčů hry Mourek: přezdívka a heslo, žádné e-maily.
-- K tabulkám se z webu nikdo přímo nedostane. Hra volá jen funkce níže.
create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.hraci (
  id uuid primary key default gen_random_uuid(),
  jmeno text not null check (char_length(jmeno) between 3 and 20),
  klic text not null unique,                 -- přezdívka malými písmeny
  heslo text not null,                       -- jen otisk (bcrypt)
  postup jsonb,
  verze bigint not null default 0,
  chyb int not null default 0,
  zamek timestamptz,
  vytvoren timestamptz not null default now(),
  naposled timestamptz not null default now()
);
create table if not exists public.relace (
  otisk text primary key,                    -- otisk přihlašovacího tokenu
  hrac uuid not null references public.hraci(id) on delete cascade,
  vyprsi timestamptz not null
);
create index if not exists relace_hrac on public.relace(hrac);
alter table public.hraci enable row level security;
alter table public.relace enable row level security;
revoke all on public.hraci, public.relace from public, anon, authenticated;

create or replace function public.m_token(h uuid) returns text language plpgsql security definer set search_path = '' as $$
declare t text := encode(extensions.gen_random_bytes(32), 'hex');
begin
  delete from public.relace where vyprsi < now();
  insert into public.relace values (encode(extensions.digest(t, 'sha256'), 'hex'), h, now() + interval '400 days');
  delete from public.relace r where r.hrac = h and r.otisk not in (select otisk from public.relace where hrac = h order by vyprsi desc limit 10);
  return t;
end $$;

create or replace function public.m_hrac(p_token text) returns uuid language sql stable security definer set search_path = '' as $$
  select hrac from public.relace where otisk = encode(extensions.digest(coalesce(p_token, ''), 'sha256'), 'hex') and vyprsi > now()
$$;

create or replace function public.registrace(p_jmeno text, p_heslo text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare j text := regexp_replace(btrim(coalesce(p_jmeno, '')), '\s+', ' ', 'g'); h uuid;
begin
  if char_length(j) not between 3 and 20 or j !~ '^[[:alnum:]áčďéěíňóřšťúůýžÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ _.-]+$' then return '{"chyba":"JMENO"}'; end if;
  if char_length(coalesce(p_heslo, '')) < 8 or octet_length(p_heslo) > 72 then return '{"chyba":"HESLO"}'; end if;
  if (select count(*) from public.hraci where vytvoren > now() - interval '1 hour') >= 200 then return '{"chyba":"MOC"}'; end if;
  insert into public.hraci (jmeno, klic, heslo) values (j, lower(j), extensions.crypt(p_heslo, extensions.gen_salt('bf', 10))) on conflict (klic) do nothing returning id into h;
  if h is null then return '{"chyba":"OBSAZENO"}'; end if;
  return jsonb_build_object('token', public.m_token(h), 'id', h, 'jmeno', j);
end $$;

create or replace function public.prihlaseni(p_jmeno text, p_heslo text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare r public.hraci;
begin
  select * into r from public.hraci where klic = lower(regexp_replace(btrim(coalesce(p_jmeno, '')), '\s+', ' ', 'g')) for update;
  if r.id is null then return '{"chyba":"NESEDI"}'; end if;
  if r.zamek > now() then return '{"chyba":"POKUSY"}'; end if;
  if octet_length(coalesce(p_heslo, '')) > 72 or extensions.crypt(coalesce(p_heslo, ''), r.heslo) <> r.heslo then
    -- po deseti špatných heslech se účet na čtvrt hodiny zamkne
    update public.hraci set chyb = case when chyb >= 9 then 0 else chyb + 1 end, zamek = case when chyb >= 9 then now() + interval '15 minutes' end where id = r.id;
    return '{"chyba":"NESEDI"}';
  end if;
  update public.hraci set chyb = 0, zamek = null, naposled = now() where id = r.id;
  return jsonb_build_object('token', public.m_token(r.id), 'id', r.id, 'jmeno', r.jmeno);
end $$;

create or replace function public.nacti(p_token text) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare h uuid := public.m_hrac(p_token);
begin
  if h is null then return '{"chyba":"RELACE"}'; end if;
  return (select jsonb_build_object('postup', postup, 'verze', verze) from public.hraci where id = h);
end $$;

-- Uloží jen tehdy, když mezitím neuložilo jiné zařízení. Jinak hra postup znovu načte a sloučí.
create or replace function public.uloz(p_token text, p_postup jsonb, p_verze bigint) returns jsonb language plpgsql security definer set search_path = '' as $$
declare h uuid := public.m_hrac(p_token); v bigint;
begin
  if h is null then return '{"chyba":"RELACE"}'; end if;
  if jsonb_typeof(p_postup) is distinct from 'object' or octet_length(p_postup::text) > 200000 then return '{"chyba":"DATA"}'; end if;
  update public.hraci u set postup = p_postup, verze = u.verze + 1, naposled = now() where u.id = h and u.verze = p_verze returning u.verze into v;
  if v is null then return '{"chyba":"KONFLIKT"}'; end if;
  return jsonb_build_object('verze', v);
end $$;

create or replace function public.odhlaseni(p_token text) returns void language sql security definer set search_path = '' as $$
  delete from public.relace where otisk = encode(extensions.digest(coalesce(p_token, ''), 'sha256'), 'hex')
$$;

create or replace function public.smaz_ucet(p_token text, p_heslo text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare h uuid := public.m_hrac(p_token);
begin
  if h is null then return '{"chyba":"RELACE"}'; end if;
  delete from public.hraci u where u.id = h and u.heslo = extensions.crypt(coalesce(p_heslo, ''), u.heslo);
  if not found then return '{"chyba":"NESEDI"}'; end if;
  return '{"ok":true}';
end $$;

create or replace function public.ziju() returns bigint language sql stable security definer set search_path = '' as $$ select count(*) from public.hraci $$;

revoke all on all functions in schema public from public, anon, authenticated;
grant execute on function public.registrace(text, text), public.prihlaseni(text, text), public.nacti(text), public.uloz(text, jsonb, bigint), public.odhlaseni(text), public.smaz_ucet(text, text), public.ziju() to anon;
