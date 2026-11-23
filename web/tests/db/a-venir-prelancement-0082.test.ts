import { randomUUID } from "node:crypto";
import { beforeAll, describe, expect, it } from "vitest";
import { creerBanc, migrationsJusqua, type Banc, type Qui } from "./banc";

// Migration 0082 (demande du 23 novembre 2026) :
//   - les formations « à venir » : au catalogue et sur leur fiche (titre, bannière, description, programme), mais rien ne
//     s'y suit (ni inscription, ni leçon, ni aperçu) tant qu'elles ne sont pas publiées ; une formation en brouillon
//     seulement devient « à venir », avec ou sans leçons ;
//   - le pré-lancement de la plateforme : catalogue et fiches visibles, mais aucune leçon (aperçus compris) ni
//     inscription pour les étudiants et les visiteurs ; l'équipe et les formateurs gardent tout.

const MIGRATION = "supabase/migrations/0082_a_venir_prelancement.sql";

let banc: Banc;
const [ADMIN, ETUDIANT] = Array.from({ length: 2 }, () => randomUUID());
let formation: string;
let apercu: string;

const un = async <T>(qui: Qui, sql: string, params: unknown[] = []) => (await banc.en<{ r: T }>(qui, sql, params))[0].r;
const refus = (p: Promise<unknown>) => p.then(() => "accepté", (e: Error) => e.message);
const statut = (s: string) => banc.db.query("update public.formations set statut = $1::public.statut_formation where id = $2", [s, formation]);
const acces = (qui: Qui) => un<boolean>(qui, "select public.acces_lecon($1) as r", [apercu]);
const sInscrire = () => refus(banc.en({ id: ETUDIANT }, "select public.s_inscrire_formation($1)", [formation]));
const visible = async (qui: Qui) => (await banc.en<{ id: string }>(qui, "select id from public.formations where id = $1", [formation])).length === 1;
const programme = async (qui: Qui) => (await banc.en<{ titre: string }>(qui, "select l.titre from public.lecons l join public.modules m on m.id = l.module_id where m.formation_id = $1", [formation])).map((l) => l.titre);
const prelancement = (actif: boolean, qui: Qui = { id: ADMIN }) => banc.en(qui, "select public.regler_prelancement($1)", [actif]);

beforeAll(async () => {
  banc = await creerBanc(migrationsJusqua("0081"));
  await banc.creerCompte(ADMIN, ["admin"]);
  await banc.creerCompte(ETUDIANT);
  await banc.appliquer(MIGRATION);
  formation = (await banc.db.query<{ id: string }>("insert into public.formations (slug, titre, gratuite) values ('bientot', 'Bientôt', true) returning id")).rows[0].id;
  const leModule = (await banc.db.query<{ id: string }>("insert into public.modules (formation_id, titre) values ($1, 'Module 1') returning id", [formation])).rows[0].id;
  apercu = (await banc.db.query<{ id: string }>("insert into public.lecons (module_id, titre, apercu, publiee) values ($1, 'Découvrir', true, true) returning id", [leModule])).rows[0].id;
}, 180_000);

describe("Une formation « à venir »", () => {
  it("au catalogue et sur sa fiche (programme compris), pour tous ; mais ni aperçu, ni inscription", async () => {
    expect(await visible("anon")).toBe(false);
    await statut("a_venir");
    expect(await visible("anon")).toBe(true);
    expect(await visible({ id: ETUDIANT })).toBe(true);
    expect(await programme("anon")).toEqual(["Découvrir"]);
    expect(await acces("anon")).toBe(false);
    expect(await acces({ id: ETUDIANT })).toBe(false);
    expect(await un<boolean>({ id: ETUDIANT }, "select public.formation_ouverte($1) as r", [formation])).toBe(false);
    expect(await sInscrire()).toBe("Cette formation arrive bientôt : elle n’est pas encore ouverte.");
    // L'équipe la prépare et la relit.
    expect(await acces({ id: ADMIN })).toBe(true);
    // Elle se met en favori (pour la retrouver à son ouverture).
    expect(await refus(banc.en({ id: ETUDIANT }, "insert into public.favoris (profil_id, formation_id) values ($1, $2)", [ETUDIANT, formation]))).toBe("accepté");
  });

  it("publiée, tout s'ouvre ; elle ne redevient plus « à venir » (ses inscrits perdraient l'accès)", async () => {
    await statut("publiee");
    expect(await acces("anon")).toBe(true);
    expect(await sInscrire()).toBe("accepté");
    expect((await banc.db.query<{ p: string | null }>("select publiee_le as p from public.formations where id = $1", [formation])).rows[0].p).not.toBeNull();
    expect(await refus(statut("a_venir"))).toBe("Seule une formation en brouillon peut être annoncée « à venir ».");
  });

  it("de « à venir », elle revient en brouillon ; le journal dit « À venir »", async () => {
    const autre = (await banc.db.query<{ id: string }>("insert into public.formations (slug, titre, statut) values ('autre', 'Autre', 'a_venir') returning id")).rows[0].id;
    expect(await refus(banc.db.query("update public.formations set statut = 'brouillon' where id = $1", [autre]))).toBe("accepté");
    expect((await banc.db.query<{ r: string }>("select public.libelle_statut_formation('a_venir') as r")).rows[0].r).toBe("À venir");
  });
});

describe("Le pré-lancement de la plateforme", () => {
  it("désactivé au départ ; réglé par l'équipe seulement, et noté au journal", async () => {
    expect(await un<boolean>("anon", "select public.prelancement() as r")).toBe(false);
    expect(await refus(prelancement(true, { id: ETUDIANT }))).toBe("Réservé à l’équipe.");
    await prelancement(true);
    expect(await un<boolean>("anon", "select public.prelancement() as r")).toBe(true);
    const journal = (await banc.db.query<{ resume: string }>("select resume from public.journal_actions where action = 'prelancement' order by cree_le desc limit 1")).rows[0];
    expect(journal.resume).toBe("Pré-lancement activé");
  });

  it("activé : la fiche se voit, mais ni aperçu, ni leçon, ni inscription ; l'équipe garde tout", async () => {
    // La formation est publiée (test précédent) et l'étudiant y est inscrit.
    expect(await visible("anon")).toBe(true);
    expect(await acces("anon")).toBe(false);
    expect(await acces({ id: ETUDIANT })).toBe(false);
    expect(await un<boolean>({ id: ETUDIANT }, "select public.formation_ouverte($1) as r", [formation])).toBe(false);
    expect(await refus(banc.en({ id: ETUDIANT }, "select public.s_inscrire_formation($1)", [formation]))).toBe("Étudium ouvre bientôt : les formations s’ouvriront au lancement.");
    expect(await acces({ id: ADMIN })).toBe(true);
  });

  it("désactivé : tout se rouvre", async () => {
    await prelancement(false);
    expect(await acces("anon")).toBe(true);
    expect(await acces({ id: ETUDIANT })).toBe(true);
  });
});
