"use server";

import { refresh } from "next/cache";
import { exigerDomaine } from "@/lib/admin/garde";
import { estFonctionAbsente } from "@/lib/contenus/lecture";

// Le réglage du pré-lancement (0082), depuis le back-office (page Formations). L'équipe des contenus le règle ; la base
// revérifie, et le note au journal.

const ECHEC = "L’opération n’a pas abouti. Réessayez.";
const MIGRATION = "Appliquez la migration 0082 (guide « Ce qui te revient », section 81).";

export async function reglerPrelancement(actif: boolean): Promise<{ ok: true } | { ok: false; message: string }> {
  const garde = await exigerDomaine("contenus");
  if ("erreur" in garde) return { ok: false, message: garde.erreur };
  const { error } = await garde.supabase.rpc("regler_prelancement", { p_actif: actif === true });
  if (error) {
    if (estFonctionAbsente(error)) return { ok: false, message: MIGRATION };
    return { ok: false, message: (error.code === "P0001" || error.code === "42501") && error.message ? error.message.replace(/'/g, "’") : ECHEC };
  }
  refresh();
  return { ok: true };
}
