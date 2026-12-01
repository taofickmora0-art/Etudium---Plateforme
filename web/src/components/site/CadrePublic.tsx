import type { ReactNode } from "react";
import { EnTetePublic } from "./EnTetePublic";
import { PiedDePagePublic } from "./PiedDePagePublic";

/**
 * Cadre des pages publiques (NdCataloguePublic, NdFormationPublic) : fond de page, en-tête public, puis un grand bloc
 * gris-bleu arrondi (32 px) qui empile les sections de la page et, en dernier, le pied de page.
 * Marges de 20 px comme le design ; réduites à 8 px sous 640 px pour garder de la place au contenu sur téléphone.
 */
export function CadrePublic({ children, clair = false }: { children: ReactNode; clair?: boolean }) {
  // La page d'accueil, au style clair de Gradia (essai du 1er décembre 2026) : fines rayures sur toute la page, en-tête
  // en pilule flottante, sections posées sur le fond (sans grand bloc gris-bleu), pied de page en carte claire.
  if (clair) {
    return (
      <div className="trame-diagonale box-border flex min-h-dvh flex-col bg-page px-2 pb-2 sm:px-5 sm:pb-5">
        <EnTetePublic flottant />
        <main id="contenu" className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col gap-[clamp(28px,4.5vw,56px)] pt-2">
          {children}
        </main>
        <div className="mx-auto mt-[clamp(28px,4.5vw,56px)] w-full max-w-[1240px]">
          <PiedDePagePublic clair />
        </div>
      </div>
    );
  }
  return (
    <div className="box-border flex min-h-dvh flex-col bg-page px-2 pb-2 sm:px-5 sm:pb-5">
      <EnTetePublic />
      <div className="flex flex-1 flex-col gap-5 rounded-coque bg-coque p-2 sm:p-5">
        <main id="contenu" className="flex flex-1 flex-col gap-5">
          {children}
        </main>
        <PiedDePagePublic />
      </div>
    </div>
  );
}
