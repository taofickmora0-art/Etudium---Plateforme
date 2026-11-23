import { cache } from "react";
import { demoModeActive } from "@/lib/auth/current-user";
import { createClient } from "@/lib/supabase/server";

// Le pré-lancement de la plateforme (0082, 23 novembre 2026) : activé, le catalogue et les fiches restent visibles, mais
// les étudiants et les visiteurs n'ouvrent aucune leçon et ne s'inscrivent pas (la base le garantit). Les pages le lisent
// pour le dire (« Ouverture prochaine »).

/** Le pré-lancement est-il activé ? Lu une fois par requête ; sans la migration ou en panne : non (rien ne se ferme par erreur). */
export const lirePrelancement = cache(async (): Promise<boolean> => {
  if (demoModeActive()) return false;
  try {
    const { data, error } = await (await createClient()).rpc("prelancement");
    return !error && data === true;
  } catch {
    return false;
  }
});
