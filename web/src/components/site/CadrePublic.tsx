import type { ReactNode } from "react";
import { EnTetePublic } from "./EnTetePublic";
import { PiedDePagePublic } from "./PiedDePagePublic";

/**
 * Cadre des pages publiques (landing, catalogue, fiches, bibliothèque, vérification) : le style clair de la page
 * d'accueil (Gradia), partout depuis le 1er décembre 2026. Fines rayures sur toute la page, en-tête en pilule flottante,
 * sections posées sur le fond (plus de grand bloc gris-bleu), pied de page en carte claire. Marges de 20 px ; 8 px sous
 * 640 px pour garder de la place au contenu sur téléphone.
 */
export function CadrePublic({ children, aere = false }: { children: ReactNode; /** La landing : de grands espaces entre les sections. */ aere?: boolean }) {
  return (
    <div className="trame-diagonale box-border flex min-h-dvh flex-col bg-page px-2 pb-2 sm:px-5 sm:pb-5">
      <EnTetePublic flottant />
      <main
        id="contenu"
        className={`mx-auto flex w-full max-w-[1240px] flex-1 flex-col pt-2 ${aere ? "gap-[clamp(28px,4.5vw,56px)]" : "gap-[clamp(14px,2vw,20px)]"}`}
      >
        {children}
      </main>
      <div className="mx-auto mt-[clamp(28px,4.5vw,56px)] w-full max-w-[1240px]">
        <PiedDePagePublic clair />
      </div>
    </div>
  );
}
