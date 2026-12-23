-- Zkoušecí režim (odemčené všechny světy). Zapíná ho jen autorka v databázi, hráč si ho zapnout nemůže.
alter table public.hraci add column if not exists zkouska boolean not null default false;
create or replace function public.nacti(p_token text) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare h uuid := public.m_hrac(p_token);
begin
  if h is null then return '{"chyba":"RELACE"}'; end if;
  return (select jsonb_build_object('postup', postup, 'verze', verze, 'heslo', heslo is not null, 'klicu', (select count(*) from public.klice k where k.hrac = h), 'zkouska', zkouska) from public.hraci where id = h);
end $$;
