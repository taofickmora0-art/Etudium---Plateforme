import { beforeEach, describe, expect, it, vi } from "vitest";
import { ACCES_EQUIPE } from "@/lib/admin/garde";
import { fauxSupabase } from "../admin/faux-supabase";

// Le pré-lancement de la plateforme (0082, 23 novembre 2026) : lu par les pages (fiche, catalogue, leçon), réglé par
// l'équipe depuis le back-office ; la base revérifie et ferme les leçons et l'inscription aux étudiants.

const faux = fauxSupabase();
vi.mock("@/lib/supabase/server", () => ({ createClient: async () => faux.client }));
const getShellUser = vi.fn();
vi.mock("@/lib/auth/current-user", () => ({ getShellUser: () => getShellUser(), demoModeActive: () => false }));
const refresh = vi.fn();
vi.mock("next/cache", () => ({ refresh: () => refresh() }));

const { lirePrelancement } = await import("@/lib/plateforme/prelancement");
const { reglerPrelancement } = await import("@/lib/plateforme/actions");

beforeEach(() => {
  faux.vider();
  refresh.mockClear();
  getShellUser.mockResolvedValue({ prenom: "Awa", nom: "K", roles: ["etudiant", "admin"] });
});

describe("Lire le pré-lancement", () => {
  it("la réponse de la base ; sans la migration ou en panne : désactivé (rien ne se ferme par erreur)", async () => {
    faux.repondre("rpc.prelancement", { data: true });
    expect(await lirePrelancement()).toBe(true);
    faux.repondre("rpc.prelancement", { data: false });
    expect(await lirePrelancement()).toBe(false);
    faux.repondre("rpc.prelancement", { error: { code: "PGRST202", message: "absente" } });
    expect(await lirePrelancement()).toBe(false);
  });
});

describe("Le régler", () => {
  it("l'équipe l'active ou le désactive ; la page se recharge", async () => {
    faux.repondre("rpc.regler_prelancement", { data: true });
    expect(await reglerPrelancement(true)).toEqual({ ok: true });
    expect(faux.de("rpc", "regler_prelancement")[0].valeurs).toEqual({ p_actif: true });
    expect(refresh).toHaveBeenCalled();
  });

  it("hors de l'équipe : refusé sans appel ; un refus de la base : son message ; sans la migration : laquelle appliquer", async () => {
    getShellUser.mockResolvedValue({ prenom: "Ali", nom: "B", roles: ["etudiant"] });
    expect(await reglerPrelancement(true)).toEqual({ ok: false, message: ACCES_EQUIPE });
    expect(faux.appels).toEqual([]);
    getShellUser.mockResolvedValue({ prenom: "Awa", nom: "K", roles: ["etudiant", "admin"] });
    faux.repondre("rpc.regler_prelancement", { error: { code: "42501", message: "Réservé à l'équipe." } });
    expect(await reglerPrelancement(true)).toEqual({ ok: false, message: "Réservé à l’équipe." });
    faux.repondre("rpc.regler_prelancement", { error: { code: "PGRST202", message: "absente" } });
    expect(await reglerPrelancement(false)).toEqual({ ok: false, message: "Appliquez la migration 0082 (guide « Ce qui te revient », section 81)." });
  });
});
