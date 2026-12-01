-- Migration 0083 : les formations de la page d'accueil, choisies par l'équipe (demande du 1er décembre 2026).
--   - La section « Pour bien commencer » montre les formations que l'équipe met en avant depuis le back-office ; quatre
--     au plus, publiées ou à venir (une formation annoncée peut s'y montrer). Sans choix, l'accueil garde sa sélection
--     automatique (gratuites, puis populaires, puis récentes).
--   - Seule l'équipe des contenus choisit : un formateur, qui peut modifier sa formation, ne la met pas en avant.
--   - La date de mise en avant range les formations (la première choisie d'abord) ; elle s'efface au retrait.
-- Rejouable.

begin;

alter table public.formations add column if not exists en_avant boolean not null default false;
alter table public.formations add column if not exists en_avant_le timestamptz;

comment on column public.formations.en_avant is 'Mise en avant sur la page d''accueil (« Pour bien commencer »), par l''équipe ; quatre au plus.';
comment on column public.formations.en_avant_le is 'Date de la mise en avant : l''ordre de la page d''accueil (la première choisie d''abord).';

create or replace function public.en_avant_regle()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'UPDATE' and new.en_avant is not distinct from old.en_avant then
    return new;
  end if;
  if tg_op = 'INSERT' and not new.en_avant then
    return new;
  end if;
  if not (select public.equipe_contenus()) then
    raise exception 'Seule l’équipe choisit les formations de l’accueil.' using errcode = '42501';
  end if;
  if not new.en_avant then
    new.en_avant_le := null;
    return new;
  end if;
  if new.statut::text not in ('publiee', 'a_venir') then
    raise exception 'Seule une formation publiée ou à venir peut aller sur l’accueil.' using errcode = 'P0001';
  end if;
  if (
    select count(*)
    from public.formations f
    where f.en_avant and f.id <> new.id and f.statut::text in ('publiee', 'a_venir')
  ) >= 4 then
    raise exception 'Quatre formations au plus sur l’accueil : retirez-en une d’abord.' using errcode = 'P0001';
  end if;
  new.en_avant_le := now();
  return new;
end;
$$;

drop trigger if exists formations_en_avant_regle on public.formations;
create trigger formations_en_avant_regle
  before insert or update of en_avant on public.formations
  for each row execute function public.en_avant_regle();

commit;
