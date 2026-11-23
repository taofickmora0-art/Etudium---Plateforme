-- Migration 0082 : les formations « à venir » et le pré-lancement de la plateforme (demande du 23 novembre 2026).
--   - « À venir » : une formation annoncée. Elle se voit au catalogue et sur sa fiche (titre, bannière, description,
--     programme), pour tous, avec le badge « À venir » ; rien ne s'y suit (ni inscription, ni leçon, ni aperçu) tant
--     qu'elle n'est pas publiée. Seule une formation en brouillon devient « à venir », avec ou sans leçons ; elle se
--     publie ensuite (tout s'ouvre, et la notification « nouvelle formation » part à ce moment-là) ou revient en
--     brouillon. Une formation publiée ne redevient pas « à venir » : ses inscrits perdraient l'accès (la désactivation
--     sert à cela).
--   - Le pré-lancement : un réglage de la plateforme. Activé, le catalogue et les fiches restent visibles, mais les
--     étudiants et les visiteurs n'ouvrent aucune leçon (aperçus compris) et ne s'inscrivent pas. L'équipe et les
--     formateurs gardent tout (ils préparent le lancement). L'équipe le règle ; c'est noté au journal.
-- Rejouable.

-- ─── Le nouvel état ─────────────────────────────────────────────────────────────────────────────────
-- Il ne sert pas dans cette migration (Postgres l'interdit avant sa validation, comme en 0059) : les fonctions
-- comparent le texte du statut.
alter type public.statut_formation add value if not exists 'a_venir';

begin;

-- ─── Qui voit une formation (dernière définition : 0014_espace_formateur.sql) ───────────────────────
-- « À venir » se voit comme « publiée ». Le programme suit (modules et leçons héritent de cette règle) ; le contenu des
-- leçons reste gardé par acces_lecon.
drop policy if exists "formations publiées visibles" on public.formations;
create policy "formations publiées visibles" on public.formations
  for select to anon, authenticated
  using (
    statut::text in ('publiee', 'a_venir')
    or (select public.equipe_contenus())
    or public.formation_commencee(id)
    or formateur_id = (select public.ma_fiche_formateur())
  );

-- ─── Les passages de « à venir » ────────────────────────────────────────────────────────────────────
create or replace function public.a_venir_regle()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'UPDATE' and new.statut::text = 'a_venir' and old.statut::text not in ('brouillon', 'a_venir') then
    raise exception 'Seule une formation en brouillon peut être annoncée « à venir ».' using errcode = 'P0001';
  end if;
  if tg_op = 'UPDATE' and old.statut::text = 'a_venir' and new.statut::text not in ('a_venir', 'brouillon', 'publiee') then
    raise exception 'Une formation à venir se publie ou revient en brouillon.' using errcode = 'P0001';
  end if;
  return new;
end;
$$;
drop trigger if exists formations_a_venir_regle on public.formations;
create trigger formations_a_venir_regle
  before insert or update of statut on public.formations
  for each row execute function public.a_venir_regle();

-- ─── Le libellé, pour le journal (dernière définition : 0061_journal_comptes.sql) ───────────────────
create or replace function public.libelle_statut_formation(p_statut text)
returns text
language sql
immutable
set search_path = ''
as $$
  select case p_statut
    when 'brouillon' then 'Brouillon'
    when 'a_venir' then 'À venir'
    when 'publiee' then 'Publiée'
    when 'archivee' then 'Archivée'
    when 'desactivee' then 'Désactivée'
    else p_statut
  end;
$$;

-- ─── Les favoris : une formation à venir aussi, pour la retrouver à son ouverture (0009) ─────────────
drop policy if exists "ses favoris : ajout" on public.favoris;
create policy "ses favoris : ajout" on public.favoris
  for insert to authenticated
  with check (
    profil_id = (select auth.uid())
    and exists (select 1 from public.formations f where f.id = formation_id and f.statut::text in ('publiee', 'a_venir'))
  );

-- ─── Le réglage du pré-lancement ────────────────────────────────────────────────────────────────────
create table if not exists public.reglages_plateforme (
  id boolean primary key default true check (id),
  prelancement boolean not null default false,
  modifie_le timestamptz,
  modifie_par uuid references public.profils (id) on delete set null
);
insert into public.reglages_plateforme (id) values (true) on conflict (id) do nothing;
alter table public.reglages_plateforme enable row level security;
revoke all on public.reglages_plateforme from public, anon, authenticated;

-- Lu partout (pages, règles d'accès), visiteurs compris.
create or replace function public.prelancement()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((select r.prelancement from public.reglages_plateforme r where r.id), false);
$$;

create or replace function public.regler_prelancement(p_actif boolean)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform public.exiger_compte_actif();
  if not public.equipe_contenus() then
    raise exception 'Réservé à l’équipe.' using errcode = '42501';
  end if;
  update public.reglages_plateforme
  set prelancement = coalesce(p_actif, false), modifie_le = now(), modifie_par = (select auth.uid())
  where id;
  return public.prelancement();
end;
$$;

create or replace function public.journal_reglages_plateforme()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.prelancement is not distinct from old.prelancement then
    return null;
  end if;
  perform public.journaliser('contenus', 'prelancement', null, null, null,
    case when new.prelancement then 'Pré-lancement activé' else 'Pré-lancement désactivé' end);
  return null;
end;
$$;
drop trigger if exists journal_reglages_plateforme on public.reglages_plateforme;
create trigger journal_reglages_plateforme after update of prelancement on public.reglages_plateforme
  for each row execute function public.journal_reglages_plateforme();

-- ─── L'accès aux leçons, l'ouverture et l'inscription (dernières définitions : 0079_plusieurs_roles.sql) ──
-- Seule la part des étudiants et des visiteurs change : rien pendant le pré-lancement. « À venir » n'ouvre déjà rien :
-- ces règles n'ouvrent que les formations publiées.
create or replace function public.acces_lecon(p_lecon uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select not public.compte_suspendu() and (
    public.equipe_contenus()
    or public.formateur_de(public.formation_de_la_lecon(p_lecon))
    or (
      ((select auth.uid()) is null or public.a_role('etudiant'))
      and not public.prelancement()
      and exists (
        select 1
        from public.lecons l
        join public.modules m on m.id = l.module_id
        join public.formations f on f.id = m.formation_id
        where l.id = p_lecon
          and f.statut = 'publiee'
          and l.publiee
          and (
            l.apercu
            or (
              ((f.gratuite and (select auth.uid()) is not null) or public.abonne((select auth.uid())))
              and exists (
                select 1 from public.inscriptions_formations i
                where i.profil_id = (select auth.uid()) and i.formation_id = f.id
              )
            )
          )
      )
    )
  );
$$;

create or replace function public.formation_ouverte(p_formation uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select not public.compte_suspendu() and (
    public.equipe_contenus()
    or public.formateur_de(p_formation)
    or (
      ((select auth.uid()) is null or public.a_role('etudiant'))
      and not public.prelancement()
      and exists (
        select 1
        from public.formations f
        where f.id = p_formation
          and f.statut = 'publiee'
          and ((f.gratuite and (select auth.uid()) is not null) or public.abonne((select auth.uid())))
      )
    )
  );
$$;

create or replace function public.s_inscrire_formation(p_formation uuid)
returns timestamptz
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_le timestamptz;
begin
  if v_uid is null then
    raise exception 'Connectez-vous pour vous inscrire à cette formation.' using errcode = '42501';
  end if;
  if public.compte_suspendu() then
    raise exception 'Votre compte est suspendu.' using errcode = '42501';
  end if;
  if not public.a_role('etudiant') then
    raise exception 'Un compte formateur ne suit pas de formation.' using errcode = '42501';
  end if;
  if public.formateur_de(p_formation) then
    raise exception 'Vous êtes le formateur de cette formation.' using errcode = '42501';
  end if;
  if public.equipe_contenus() then
    raise exception 'L’équipe a déjà accès à toutes les formations.' using errcode = '42501';
  end if;
  if exists (select 1 from public.formations f where f.id = p_formation and f.statut::text = 'a_venir') then
    raise exception 'Cette formation arrive bientôt : elle n’est pas encore ouverte.';
  end if;
  if not exists (select 1 from public.formations f where f.id = p_formation and f.statut = 'publiee') then
    raise exception 'Cette formation n’est pas disponible.';
  end if;
  if public.prelancement() then
    raise exception 'Étudium ouvre bientôt : les formations s’ouvriront au lancement.';
  end if;
  if not public.formation_ouverte(p_formation) then
    raise exception 'Cette formation est réservée aux abonnés : un abonnement ouvre toutes les formations.' using errcode = '42501';
  end if;
  insert into public.inscriptions_formations (profil_id, formation_id)
  values (v_uid, p_formation)
  on conflict do nothing;
  select i.inscrit_le into v_le from public.inscriptions_formations i where i.profil_id = v_uid and i.formation_id = p_formation;
  return v_le;
end;
$$;

-- ─── Droits ─────────────────────────────────────────────────────────────────────────────────────────
revoke execute on function public.a_venir_regle() from public, anon, authenticated;
revoke execute on function public.journal_reglages_plateforme() from public, anon, authenticated;
revoke execute on function public.prelancement() from public;
grant execute on function public.prelancement() to anon, authenticated;
revoke execute on function public.regler_prelancement(boolean) from public, anon;
grant execute on function public.regler_prelancement(boolean) to authenticated;

commit;
