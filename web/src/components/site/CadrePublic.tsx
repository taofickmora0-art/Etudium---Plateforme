import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { EnTetePublic } from "./EnTetePublic";
import { PiedDePagePublic } from "./PiedDePagePublic";

/**
 * Cadre des pages publiques (landing, catalogue, fiches, bibliothèque, profils, vérification), pour un visiteur, au style
 * « Étudium Campus » de la page d'accueil sur tout le site public depuis le 2 décembre 2026 : fond uni, en-tête en verre
 * façon iPhone qui floute la page en défilant, pied de page bleu nuit. Marges de 20 px ; 8 px sous 640 px pour garder de
 * la place au contenu sur téléphone. `campus` : la page d'accueil, aux plus grands espaces entre les sections.
 *
 * La classe `cadre-public` permet à une page partagée avec l'espace membre (vérification d'un certificat) de ne changer
 * que pour un visiteur (`in-[.cadre-public]:…`) : l'espace membre ne bouge pas.
 */
export function CadrePublic({ children, campus = false }: { children: ReactNode; campus?: boolean }) {
  return (
    <div className="cadre-public box-border flex min-h-dvh flex-col bg-[#EEF0F6] px-2 pb-2 sm:px-5 sm:pb-5">
      <EnTetePublic flottant verre />
      <main
        id="contenu"
        className={cn("mx-auto flex w-full max-w-[1320px] flex-1 flex-col pt-2", campus ? "gap-[clamp(20px,3.4vw,44px)]" : "gap-[clamp(16px,2.4vw,28px)]")}
      >
        {children}
      </main>
      <div className="mx-auto mt-[clamp(20px,3.4vw,44px)] w-full max-w-[1320px]">
        <PiedDePagePublic nuit />
      </div>
    </div>
  );
}
