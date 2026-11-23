// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import { correspondAuFiltre, ETATS, etatFormation } from "@/lib/contenus/etat";
import { STATUTS } from "@/lib/contenus/libelles";

// « À venir » au back-office (0082, 23 novembre 2026) : un brouillon s'annonce ; annoncé, il se publie ou revient en
// brouillon ; son état a son libellé et son filtre.

vi.mock("@/lib/admin/actions", () => ({ setStatutFormation: vi.fn(), deleteFormation: vi.fn() }));
const { actionsFormation, dejaPubliee, LIBELLES_ACTIONS } = await import("@/components/admin/formations/ActionsFormation");

describe("Les actions d'une formation", () => {
  it("un brouillon se publie ou s'annonce « à venir » ; à venir, il se publie ou revient en brouillon", () => {
    expect(actionsFormation({ statut: "brouillon", etat: "brouillon" })).toEqual(["publier", "aVenir", "supprimer"]);
    expect(actionsFormation({ statut: "a_venir", etat: "a_venir" })).toEqual(["publier", "brouillon"]);
    expect(LIBELLES_ACTIONS.aVenir).toBe("Mettre à venir");
    expect(LIBELLES_ACTIONS.brouillon).toBe("Remettre en brouillon");
    // Jamais publiée : elle n'a ni apprenants ni adresse figée.
    expect(dejaPubliee({ statut: "a_venir", publieeLe: null })).toBe(false);
  });

  it("son état : « À venir », avec son filtre", () => {
    expect(etatFormation({ statut: "a_venir", envoyeeLe: null, renvoyeeLe: null })).toBe("a_venir");
    expect(ETATS.a_venir).toBe("À venir");
    expect(STATUTS.a_venir).toBe("À venir");
    expect(correspondAuFiltre("a_venir", "a_venir")).toBe(true);
    expect(correspondAuFiltre("a_venir", "brouillon")).toBe(false);
  });
});
