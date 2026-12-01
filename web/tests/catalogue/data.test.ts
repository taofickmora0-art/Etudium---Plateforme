import { beforeEach, describe, expect, it, vi } from "vitest";
import { fauxSupabase } from "../admin/faux-supabase";

const faux = fauxSupabase();
vi.mock("@/lib/supabase/server", () => ({ createClient: async () => faux.client }));
vi.mock("@/lib/auth/current-user", () => ({ demoModeActive: () => false }));

const { listCatalogue, listParcoursCatalogue, getFiche } = await import("@/lib/catalogue/data");

const PARCOURS = { slug: "reussite-academique", nom: "Réussite académique", nom_court: "Académique", couleur: "academique", ordre: 1, actif: true };
const LIGNE = {
  id: "f1",
  slug: "maitriser-microsoft-excel",
  titre: "Maîtriser Microsoft Excel",
  resume: "Formules…",
  niveau: "intermediaire",
  gratuite: false,
  achat_separe: true,
  badge: "populaire",
  publiee_le: "2026-08-13T00:00:00Z",
  formations_parcours: [{ ordre: 2, parcours: PARCOURS }],
  modules: [
    { lecons: [{ duree_secondes: 370 }, { duree_secondes: 750 }] },
    { lecons: [{ duree_secondes: 800 }] },
  ],
};

describe("Lecture du catalogue", () => {
  beforeEach(() => {
    faux.vider();
  });

  it("les cartes portent la durée totale, le nombre de modules et de leçons, et seules les formations publiées sont demandées", async () => {
    faux.repondre("formations.select", { data: [LIGNE] });
    const [carte] = await listCatalogue();
    expect(carte).toMatchObject({ slug: "maitriser-microsoft-excel", dureeSecondes: 1920, nbModules: 2, nbLecons: 3, badge: "populaire" });
    expect(carte.parcours).toEqual([{ slug: "reussite-academique", nom: "Réussite académique", nomCourt: "Académique", couleur: "academique", ordre: 1, position: 2 }]);
    // Les formations « à venir » aussi (0082) : au catalogue, avec leur badge.
    expect(faux.de("formations", "select")[0].filtres).toContainEqual(["in", "statut", ["publiee", "a_venir"]]);
    expect(carte.aVenir).toBe(false);
    faux.vider();
    faux.repondre("formations.select", { data: [{ ...LIGNE, statut: "a_venir" }] });
    expect((await listCatalogue())[0].aVenir).toBe(true);
  });

  it("la mise en avant sur l'accueil (0083) est lue ; sans la migration, le catalogue se lit sans elle", async () => {
    faux.repondre("formations.select", { data: [{ ...LIGNE, en_avant: true, en_avant_le: "2026-12-01T10:00:00Z" }] });
    const [carte] = await listCatalogue();
    expect(carte).toMatchObject({ enAvant: true, enAvantLe: "2026-12-01T10:00:00Z" });
    expect(String(faux.de("formations", "select")[0].valeurs)).toContain("en_avant, en_avant_le");
    faux.vider();
    faux.repondre("formations.select", (appel) =>
      String(appel.valeurs).includes("en_avant") ? { data: null, error: { code: "42703", message: "column formations.en_avant does not exist" } } : { data: [LIGNE], error: null },
    );
    const [sans] = await listCatalogue();
    expect(sans.enAvant).toBe(false);
  });

  it("un parcours désactivé n'apparaît pas sur la carte", async () => {
    faux.repondre("formations.select", { data: [{ ...LIGNE, formations_parcours: [{ ordre: 1, parcours: { ...PARCOURS, actif: false } }] }] });
    const [carte] = await listCatalogue();
    expect(carte.parcours).toEqual([]);
  });

  it("les parcours du catalogue sont les parcours actifs, dans l'ordre", async () => {
    faux.repondre("parcours.select", { data: [PARCOURS] });
    expect(await listParcoursCatalogue()).toEqual([
      { slug: "reussite-academique", nom: "Réussite académique", nomCourt: "Académique", couleur: "academique", ordre: 1, description: "" },
    ]);
    expect(faux.de("parcours", "select")[0].filtres).toContainEqual(["eq", "actif", true]);
  });

  it("la fiche lit le programme dans l'ordre, sans jamais demander le contenu des leçons", async () => {
    faux.repondre("formations.select", {
      data: {
        ...LIGNE,
        description: "Description",
        objectifs: ["A"],
        competences: ["B"],
        formateurs: { id: "fo1", nom: "Dr Mireille Adjovi", titre: "Enseignante", domaine: "Stats", presentation: "Bio" },
        modules: [
          { id: "m2", titre: "Formules et fonctions", ordre: 2, lecons: [{ id: "l3", titre: "SI, ET, OU", duree_secondes: 800, apercu: false, ordre: 1, accessible: false }] },
          {
            id: "m1",
            titre: "Bases d’Excel",
            ordre: 1,
            lecons: [
              { id: "l2", titre: "Saisir", duree_secondes: 750, apercu: true, ordre: 2, accessible: true },
              { id: "l1", titre: "Découvrir", duree_secondes: 370, apercu: true, ordre: 1, accessible: true },
            ],
          },
        ],
      },
    });
    const fiche = await getFiche("maitriser-microsoft-excel");
    expect(fiche?.modules.map((m) => m.titre)).toEqual(["Bases d’Excel", "Formules et fonctions"]);
    expect(fiche?.modules[0].lecons.map((l) => l.id)).toEqual(["l1", "l2"]);
    expect(fiche).toMatchObject({ dureeSecondes: 1920, nbModules: 2, nbLecons: 3, formateur: { nom: "Dr Mireille Adjovi" }, objectifs: ["A"] });
    // L'identifiant de la fiche du formateur : son bloc « Formateur du cours » (0070) et son profil /formateurs/[id].
    expect(fiche?.formateur?.id).toBe("fo1");
    const [appel] = faux.de("formations", "select");
    expect(String(appel.valeurs)).toContain("formateurs(id, nom, titre, domaine, presentation)");
    expect(String(appel.valeurs)).not.toContain("lecons_contenus");
    expect(String(appel.valeurs)).toContain("accessible");
    expect(appel.filtres).toContainEqual(["in", "statut", ["publiee", "a_venir"]]);
    expect(appel.filtres).toContainEqual(["eq", "slug", "maitriser-microsoft-excel"]);
  });

  it("sans la 0082 (« a_venir » inconnu de la base, 22P02), le catalogue et la fiche relisent les seules formations publiées", async () => {
    // Le code peut partir en ligne avant la migration : rien ne casse, les formations « À venir » attendent la 0082.
    const demandeAVenir = (filtres: [string, ...unknown[]][]) => filtres.some(([op, , valeur]) => op === "in" && Array.isArray(valeur) && valeur.includes("a_venir"));
    const sansLa0082 = (donnees: unknown) => (appel: { filtres: [string, ...unknown[]][] }) =>
      demandeAVenir(appel.filtres)
        ? { data: null, error: { code: "22P02", message: 'invalid input value for enum statut_formation: "a_venir"' } }
        : { data: donnees, error: null };
    faux.repondre("formations.select", sansLa0082([LIGNE]));
    expect((await listCatalogue()).map((c) => c.slug)).toEqual(["maitriser-microsoft-excel"]);
    expect(faux.de("formations", "select").at(-1)?.filtres).toContainEqual(["in", "statut", ["publiee"]]);
    faux.vider();
    faux.repondre("formations.select", sansLa0082({ ...LIGNE, modules: [] }));
    expect((await getFiche("maitriser-microsoft-excel"))?.slug).toBe("maitriser-microsoft-excel");
    expect(faux.de("formations", "select").at(-1)?.filtres).toContainEqual(["in", "statut", ["publiee"]]);
  });

  it("une adresse qui ne peut pas être celle d'une formation ne trouve rien, sans requête", async () => {
    expect(await getFiche("Node.js")).toBeNull();
    expect(await getFiche("../admin")).toBeNull();
    expect(faux.appels).toEqual([]);
  });

  it("les cartes et la fiche portent la note moyenne et le nombre d'avis (migration 0010)", async () => {
    faux.repondre("formations.select", { data: [{ ...LIGNE, note_moyenne: 4.8, nb_avis: 126 }] });
    const [carte] = await listCatalogue();
    expect(carte).toMatchObject({ note: 4.8, nbAvis: 126 });
    expect(String(faux.de("formations", "select")[0].valeurs)).toContain("note_moyenne, nb_avis");
    faux.repondre("formations.select", { data: [LIGNE] });
    expect(await listCatalogue()).toMatchObject([{ note: null, nbAvis: 0 }]);
  });

  it("sans la migration 0010 (colonne absente, 42703), le catalogue et la fiche se relisent sans les notes", async () => {
    const reponse = (appel: { valeurs?: unknown }) => (String(appel.valeurs).includes("note_moyenne") ? { error: { code: "42703" } } : { data: [LIGNE] });
    faux.repondre("formations.select", reponse);
    expect(await listCatalogue()).toMatchObject([{ slug: "maitriser-microsoft-excel", note: null, nbAvis: 0, couverture: null }]);
    // Avec la mise en avant (0083), puis le type des leçons (0031) et la couverture, puis la couverture (0012), puis les
    // seules notes (0010), puis rien.
    expect(faux.de("formations", "select")).toHaveLength(5);
    faux.vider();
    faux.repondre("formations.select", (appel) => (String(appel.valeurs).includes("note_moyenne") ? { error: { code: "42703" } } : { data: LIGNE }));
    expect(await getFiche("maitriser-microsoft-excel")).toMatchObject({ slug: "maitriser-microsoft-excel", note: null, nbAvis: 0 });
  });

  it("la couverture est lue (migration 0012) ; sans elle, les notes restent", async () => {
    faux.repondre("formations.select", { data: [{ ...LIGNE, note_moyenne: 4.8, nb_avis: 126, couverture: "f1/a.jpg" }] });
    expect(await listCatalogue()).toMatchObject([{ couverture: "f1/a.jpg", note: 4.8 }]);
    expect(String(faux.de("formations", "select")[0].valeurs)).toContain("note_moyenne, nb_avis, couverture");
    faux.vider();
    faux.repondre("formations.select", (appel) =>
      String(appel.valeurs).includes("couverture") ? { error: { code: "42703" } } : { data: [{ ...LIGNE, note_moyenne: 4.8, nb_avis: 126 }] },
    );
    expect(await listCatalogue()).toMatchObject([{ couverture: null, note: 4.8, nbAvis: 126 }]);
  });

  it("les tables absentes sont signalées", async () => {
    faux.repondre("formations.select", { error: { code: "PGRST205" } });
    await expect(listCatalogue()).rejects.toMatchObject({ name: "TablesAbsentesError" });
  });
});
