-- Postup psí hry (Džejna a Meggie) u stejného účtu jako Mourek
alter table public.hraci add column if not exists psi jsonb, add column if not exists psi_verze bigint not null default 0;
create or replace function public.nacti_psi(p_token text) returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare h uuid := public.m_hrac(p_token);
begin
  if h is null then return '{"chyba":"RELACE"}'; end if;
  return (select jsonb_build_object('postup', psi, 'verze', psi_verze, 'heslo', heslo is not null, 'klicu', (select count(*) from public.klice k where k.hrac = h), 'zkouska', zkouska) from public.hraci where id = h);
end $$;
create or replace function public.uloz_psi(p_token text, p_postup jsonb, p_verze bigint) returns jsonb language plpgsql security definer set search_path to '' as $$
declare h uuid := public.m_hrac(p_token); v bigint;
begin
  if h is null then return '{"chyba":"RELACE"}'; end if;
  if jsonb_typeof(p_postup) is distinct from 'object' or octet_length(p_postup::text) > 100000 then return '{"chyba":"DATA"}'; end if;
  update public.hraci u set psi = p_postup, psi_verze = u.psi_verze + 1, naposled = now() where u.id = h and u.psi_verze = p_verze returning u.psi_verze into v;
  if v is null then return '{"chyba":"KONFLIKT"}'; end if;
  return jsonb_build_object('verze', v);
end $$;
revoke all on function public.nacti_psi(text), public.uloz_psi(text,jsonb,bigint) from public, authenticated;
grant execute on function public.nacti_psi(text), public.uloz_psi(text,jsonb,bigint) to anon;
