import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { EnTetePublic } from "./EnTetePublic";
import { PiedDePagePublic } from "./PiedDePagePublic";

/**
 * Cadre des pages publiques (landing, catalogue, fiches, bibliothèque, vérification) : le style clair de Gradia depuis
 * le 1er décembre 2026. Fines rayures sur toute la page, en-tête en pilule flottante, sections posées sur le fond, pied de
 * page en carte claire. Marges de 20 px ; 8 px sous 640 px pour garder de la place au contenu sur téléphone.
 * `campus` : la page d'accueil seule, au style « Étudium Campus » (2 décembre 2026) : fond uni, en-tête en verre façon
 * iPhone qui floute les photos en défilant, contenu plus large, de grands espaces entre les sections, pied de page nuit.
 */
export function CadrePublic({ children, campus = false }: { children: ReactNode; campus?: boolean }) {
  return (
    <div className={cn("box-border flex min-h-dvh flex-col px-2 pb-2 sm:px-5 sm:pb-5", campus ? "bg-[#EEF0F6]" : "trame-diagonale bg-page")}>
      <EnTetePublic flottant verre={campus} />
      <main
        id="contenu"
        className={cn(
          "mx-auto flex w-full flex-1 flex-col pt-2",
          campus ? "max-w-[1320px] gap-[clamp(20px,3.4vw,44px)]" : "max-w-[1240px] gap-[clamp(14px,2vw,20px)]",
        )}
      >
        {children}
      </main>
      <div className={cn("mx-auto w-full", campus ? "mt-[clamp(20px,3.4vw,44px)] max-w-[1320px]" : "mt-[clamp(28px,4.5vw,56px)] max-w-[1240px]")}>
        <PiedDePagePublic clair={!campus} nuit={campus} />
      </div>
    </div>
  );
}
