import { randomUUID } from "node:crypto";
import { beforeAll, describe, expect, it } from "vitest";
import { creerBanc, migrationsJusqua, type Banc } from "./banc";

// Migration 0083 (demande du 1er décembre 2026) : l'équipe choisit les formations mises en avant sur la page d'accueil
// (« Pour bien commencer ») ; quatre au plus, publiées ou à venir. Un formateur ne met pas sa formation en avant.

const MIGRATION = "supabase/migrations/0083_formations_accueil.sql";

let banc: Banc;
const [ADMIN, FORMATEUR] = Array.from({ length: 2 }, () => randomUUID());
const formations: string[] = [];
let brouillon: string;
let saFormation: string;

const refus = (p: Promise<unknown>) => p.then(() => "accepté", (e: Error) => e.message);
const enAvant = (id: string, actif: boolean, qui: { id: string } = { id: ADMIN }) =>
  banc.en(qui, "update public.formations set en_avant = $1 where id = $2", [actif, id]);
const etat = async (id: string) =>
  (await banc.db.query<{ en_avant: boolean; en_avant_le: string | null }>("select en_avant, en_avant_le from public.formations where id = $1", [id])).rows[0];

beforeAll(async () => {
  banc = await creerBanc(migrationsJusqua("0082"));
  await banc.creerCompte(ADMIN, ["admin"]);
  await banc.creerCompte(FORMATEUR, ["formateur"]);
  await banc.appliquer(MIGRATION);
  for (const n of [1, 2, 3, 4, 5]) {
    const statut = n === 5 ? "a_venir" : "publiee";
    formations.push(
      (await banc.db.query<{ id: string }>("insert into public.formations (slug, titre, statut) values ($1, $2, $3::public.statut_formation) returning id", [`f${n}`, `Formation ${n}`, statut])).rows[0].id,
    );
  }
  brouillon = (await banc.db.query<{ id: string }>("insert into public.formations (slug, titre) values ('brouillon', 'Brouillon') returning id")).rows[0].id;
  const fiche = (await banc.db.query<{ id: string }>("insert into public.formateurs (nom, compte_id) values ('Dr Mireille Adjovi', $1) returning id", [FORMATEUR])).rows[0].id;
  saFormation = (await banc.db.query<{ id: string }>("insert into public.formations (slug, titre, statut, formateur_id) values ('sienne', 'La sienne', 'publiee', $1) returning id", [fiche])).rows[0].id;
}, 180_000);

describe("Les formations de la page d'accueil", () => {
  it("par défaut, aucune ; l'équipe en met une en avant, la date est notée ; retirée, la date s'efface", async () => {
    expect(await etat(formations[0])).toEqual({ en_avant: false, en_avant_le: null });
    expect(await refus(enAvant(formations[0], true))).toBe("accepté");
    expect((await etat(formations[0])).en_avant).toBe(true);
    expect((await etat(formations[0])).en_avant_le).not.toBeNull();
    expect(await refus(enAvant(formations[0], false))).toBe("accepté");
    expect(await etat(formations[0])).toEqual({ en_avant: false, en_avant_le: null });
  });

  it("quatre au plus, publiées ou à venir (une formation à venir peut s'annoncer sur l'accueil)", async () => {
    for (const id of formations.slice(0, 3)) expect(await refus(enAvant(id, true))).toBe("accepté");
    expect(await refus(enAvant(formations[4], true))).toBe("accepté");
    expect(await refus(enAvant(formations[3], true))).toBe("Quatre formations au plus sur l’accueil : retirez-en une d’abord.");
    expect(await refus(enAvant(formations[0], false))).toBe("accepté");
    expect(await refus(enAvant(formations[3], true))).toBe("accepté");
    expect(await refus(enAvant(brouillon, true))).toBe("Seule une formation publiée ou à venir peut aller sur l’accueil.");
  });

  it("un formateur ne met pas sa formation en avant, même s'il peut la modifier", async () => {
    expect(await refus(enAvant(saFormation, true, { id: FORMATEUR }))).toBe("Seule l’équipe choisit les formations de l’accueil.");
    expect((await etat(saFormation)).en_avant).toBe(false);
  });

  it("rejouable", async () => {
    expect(await refus(banc.appliquer(MIGRATION))).toBe("accepté");
    expect((await banc.db.query<{ n: number }>("select count(*)::int as n from public.formations where en_avant")).rows[0].n).toBe(4);
  });
});
